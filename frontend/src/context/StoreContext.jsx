import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchCollections as fetchSheetsCollections, getCachedCollections } from '../lib/sheetsApi';

const StoreContext = createContext(null);

export const DEFAULT_BLOUSE_CONFIG = {
    style: 'Matching Saree Blouse',
    neck: 'Temple Boat Neck',
    sleeve: 'Elbow Length',
    back: 'Classic Dori Tie-Back',
    fabricColor: '#52121D',
    zariFinish: 'Antique Gold Zari'
};

export const getProductImages = (product) => {
    if (!product) return [];
    const raw = product.image || product.img || '';
    if (!raw || typeof raw !== 'string') return [];
    return raw
        .split(',')
        .map((u) => {
            const trimmed = u.trim();
            if (!trimmed) return '';
            // Upgrade Drive thumbnail width to w2000 for crisp high-res display
            if (trimmed.includes('drive.google.com/thumbnail') && trimmed.includes('sz=w')) {
                return trimmed.replace(/sz=w\d+/, 'sz=w2000');
            }
            return trimmed;
        })
        .filter(Boolean);
};

export const inferProductColor = (product) => {
    const text = `${product?.name || ''} ${product?.description || ''} ${product?.category || ''}`.toLowerCase();
    if (text.includes('maroon') || text.includes('crimson') || text.includes('red') || text.includes('bridal')) return 'Maroon';
    if (text.includes('emerald') || text.includes('green')) return 'Emerald';
    if (text.includes('blue') || text.includes('peacock') || text.includes('navy')) return 'Royal Blue';
    if (text.includes('gold') || text.includes('zari') || text.includes('mustard') || text.includes('yellow')) return 'Gold';
    if (text.includes('ivory') || text.includes('cream') || text.includes('white') || text.includes('off-white')) return 'Ivory';
    if (text.includes('pink') || text.includes('rose') || text.includes('magenta')) return 'Rose';
    return 'Traditional';
};

export const StoreProvider = ({ children }) => {
    const initialCached = getCachedCollections();
    const [products, setProducts] = useState(initialCached);
    const [loadingProducts, setLoadingProducts] = useState(initialCached.length === 0);
    const [productsError, setProductsError] = useState(null);

    const [wishlist, setWishlist] = useState(() => {
        try {
            const saved = localStorage.getItem('sri_achari_wishlist');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem('sri_achari_cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [active3DProduct, setActive3DProduct] = useState(null);
    const [storeCategoryFilter, setStoreCategoryFilter] = useState('All');

    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem('sri_achari_wishlist', JSON.stringify(wishlist));
        } catch {
            // ignore storage quota errors
        }
    }, [wishlist]);

    useEffect(() => {
        try {
            localStorage.setItem('sri_achari_cart', JSON.stringify(cart));
        } catch {
            // ignore storage quota errors
        }
    }, [cart]);

    const fetchProducts = useCallback(async () => {
        setLoadingProducts(true);
        setProductsError(null);
        try {
            const list = await fetchSheetsCollections({ includeDrafts: false });
            setProducts(list);
            if (list.length > 0) {
                setSelectedProduct((prev) => prev || list[0]);
                setActive3DProduct((prev) => prev || list[0]);
            }
        } catch (err) {
            console.error('Error fetching store products:', err);
            setProductsError(err.message || 'Unable to load products');
        } finally {
            setLoadingProducts(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const toggleWishlist = useCallback((product) => {
        if (!product?.id) return;
        setWishlist((prev) => {
            const exists = prev.some((item) => item.id === product.id);
            if (exists) {
                return prev.filter((item) => item.id !== product.id);
            }
            return [product, ...prev];
        });
    }, []);

    const isWishlisted = useCallback(
        (productId) => wishlist.some((item) => item.id === productId),
        [wishlist]
    );

    const addToCart = useCallback((product, blouseConfig = null) => {
        if (!product?.id) return;
        const configKey = blouseConfig ? JSON.stringify(blouseConfig) : 'standard';
        const cartItemId = `${product.id}__${configKey}`;

        setCart((prev) => {
            const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);
            if (existingIndex > -1) {
                const updated = [...prev];
                updated[existingIndex] = {
                    ...updated[existingIndex],
                    quantity: updated[existingIndex].quantity + 1
                };
                return updated;
            }
            return [
                ...prev,
                {
                    cartItemId,
                    product,
                    quantity: 1,
                    blouseConfig: blouseConfig || { ...DEFAULT_BLOUSE_CONFIG }
                }
            ];
        });
        setIsCartOpen(true);
    }, []);

    const removeFromCart = useCallback((cartItemId) => {
        setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    }, []);

    const updateCartQuantity = useCallback((cartItemId, delta) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.cartItemId === cartItemId
                        ? { ...item, quantity: item.quantity + delta }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }, []);

    const clearCart = useCallback(() => setCart([]), []);

    const exploreProductIn3D = useCallback((product) => {
        if (product) {
            setActive3DProduct(product);
            setSelectedProduct(product);
        }
        const el = document.getElementById('viewer-3d');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, []);

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce(
        (sum, item) => sum + Number(item.product?.cost || item.product?.price || 0) * item.quantity,
        0
    );

    return (
        <StoreContext.Provider
            value={{
                products,
                loadingProducts,
                productsError,
                refreshProducts: fetchProducts,
                wishlist,
                toggleWishlist,
                isWishlisted,
                cart,
                cartCount,
                cartTotal,
                addToCart,
                removeFromCart,
                updateCartQuantity,
                clearCart,
                selectedProduct,
                setSelectedProduct,
                active3DProduct,
                setActive3DProduct,
                exploreProductIn3D,
                storeCategoryFilter,
                setStoreCategoryFilter,
                isCartOpen,
                setIsCartOpen,
                isWishlistOpen,
                setIsWishlistOpen,
                isSearchOpen,
                setIsSearchOpen
            }}
        >
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const ctx = useContext(StoreContext);
    if (!ctx) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return ctx;
};
