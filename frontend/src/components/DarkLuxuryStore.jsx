import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart,
    Eye,
    ShoppingBag,
    RotateCcw,
    SlidersHorizontal,
    ArrowUpRight,
    CheckCircle2,
    X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, getProductImages, inferProductColor } from '../context/StoreContext';

const SIDEBAR_CATEGORIES = [
    'All',
    'Kanchipuram',
    'Pure Silk',
    'Soft Silk',
    'Bridal',
    'Designer',
    'Festival Collections'
];

const COLOR_FILTERS = ['All', 'Maroon', 'Gold', 'Emerald', 'Royal Blue', 'Ivory', 'Rose'];

const PRICE_FILTERS = [
    { id: 'all', label: 'All Prices', min: 0, max: Infinity },
    { id: 'under15', label: 'Under ₹15,000', min: 0, max: 14999 },
    { id: '15to40', label: '₹15,000 – ₹40,000', min: 15000, max: 40000 },
    { id: 'above40', label: 'Above ₹40,000', min: 40001, max: Infinity }
];

const DarkLuxuryStore = () => {
    const navigate = useNavigate();
    const {
        products,
        loadingProducts,
        selectedProduct,
        setSelectedProduct,
        toggleWishlist,
        isWishlisted,
        addToCart,
        storeCategoryFilter,
        setStoreCategoryFilter
    } = useStore();

    const [colorFilter, setColorFilter] = useState('All');
    const [priceFilter, setPriceFilter] = useState('all');
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);

    const filteredProducts = useMemo(() => {
        const priceObj = PRICE_FILTERS.find((p) => p.id === priceFilter) || PRICE_FILTERS[0];
        return products.filter((product) => {
            const catText = `${product.category || ''} ${product.name || ''} ${product.description || ''}`.toLowerCase();

            // Category filter
            if (storeCategoryFilter !== 'All') {
                const target = storeCategoryFilter.toLowerCase();
                if (target === 'pure silk') {
                    if (!catText.includes('pure') && !catText.includes('kanchipuram') && !catText.includes('banarasi') && !catText.includes('uppada')) {
                        return false;
                    }
                } else if (target === 'festival collections') {
                    if (!catText.includes('festiv') && !catText.includes('soft silk') && !catText.includes('zari')) {
                        return false;
                    }
                } else if (!catText.includes(target)) {
                    return false;
                }
            }

            // Color filter
            if (colorFilter !== 'All') {
                if (inferProductColor(product) !== colorFilter) {
                    return false;
                }
            }

            // Price filter
            const cost = Number(product.cost || product.price || 0);
            if (cost < priceObj.min || cost > priceObj.max) {
                return false;
            }

            return true;
        });
    }, [products, storeCategoryFilter, colorFilter, priceFilter]);

    useEffect(() => {
        if (filteredProducts.length > 0) {
            const stillVisible = filteredProducts.some((p) => p.id === selectedProduct?.id);
            if (!stillVisible) {
                setSelectedProduct(filteredProducts[0]);
            }
        }
    }, [filteredProducts, selectedProduct, setSelectedProduct]);

    const resetFilters = () => {
        setStoreCategoryFilter('All');
        setColorFilter('All');
        setPriceFilter('all');
    };

    const previewProduct = selectedProduct || filteredProducts[0] || products[0] || null;
    const previewImages = getProductImages(previewProduct);
    const previewColor = previewProduct ? inferProductColor(previewProduct) : 'Traditional';

    return (
        <section
            id="store"
            className="py-24 bg-[#171312] text-ivory border-t border-gold/15 relative"
        >
            <div className="lux-container">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-gold/15">
                    <div>
                        <span className="text-[10px] font-bold tracking-[0.45em] uppercase text-gold block mb-3">
                            Curated Dark Boutique
                        </span>
                        <h2 className="text-4xl md:text-5xl font-heading text-ivory font-bold uppercase tracking-wide">
                            The Silk <span className="italic font-light text-gold">Atelier</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-xs text-ivory/60 tracking-widest uppercase">
                            {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'} Available
                        </span>
                        <button
                            onClick={() => setMobileFiltersOpen((v) => !v)}
                            className="lg:hidden px-4 py-2.5 rounded-md border border-gold/35 text-gold text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
                        >
                            <SlidersHorizontal size={14} />
                            Filters
                        </button>
                    </div>
                </div>

                {/* 3-Column Store Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* LEFT SIDEBAR */}
                    <aside
                        className={`lg:col-span-3 bg-[#1E1817] border border-gold/20 rounded-2xl p-6 space-y-8 ${
                            mobileFiltersOpen ? 'block' : 'hidden lg:block'
                        }`}
                    >
                        <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold">
                                Refine Archive
                            </span>
                            <button
                                onClick={resetFilters}
                                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-ivory/60 hover:text-gold transition-colors cursor-pointer"
                            >
                                <RotateCcw size={12} />
                                Reset
                            </button>
                        </div>

                        {/* Category Filters */}
                        <div className="space-y-3">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/50">
                                Collections
                            </h3>
                            <div className="flex flex-col gap-1.5">
                                {SIDEBAR_CATEGORIES.map((cat) => {
                                    const active = storeCategoryFilter === cat;
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setStoreCategoryFilter(cat)}
                                            className={`text-left px-3.5 py-2.5 rounded-lg text-xs font-medium tracking-wider transition-all cursor-pointer flex items-center justify-between ${
                                                active
                                                    ? 'bg-maroon text-gold border border-gold/40 font-bold'
                                                    : 'text-ivory/75 hover:bg-burgundy/40 hover:text-ivory border border-transparent'
                                            }`}
                                        >
                                            <span>{cat}</span>
                                            {active && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Color Filters */}
                        <div className="space-y-3 pt-4 border-t border-gold/10">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/50">
                                Palette
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {COLOR_FILTERS.map((col) => {
                                    const active = colorFilter === col;
                                    return (
                                        <button
                                            key={col}
                                            onClick={() => setColorFilter(col)}
                                            className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                                                active
                                                    ? 'bg-gold text-charcoal border-gold'
                                                    : 'border-gold/25 text-ivory/70 hover:border-gold hover:text-ivory'
                                            }`}
                                        >
                                            {col}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Price Filters */}
                        <div className="space-y-3 pt-4 border-t border-gold/10">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/50">
                                Price Range
                            </h3>
                            <div className="flex flex-col gap-1.5">
                                {PRICE_FILTERS.map((pf) => {
                                    const active = priceFilter === pf.id;
                                    return (
                                        <button
                                            key={pf.id}
                                            onClick={() => setPriceFilter(pf.id)}
                                            className={`text-left px-3.5 py-2 rounded-lg text-xs transition-all cursor-pointer ${
                                                active
                                                    ? 'bg-burgundy text-gold border border-gold/35 font-semibold'
                                                    : 'text-ivory/70 hover:text-ivory hover:bg-white/5'
                                            }`}
                                        >
                                            {pf.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </aside>

                    {/* CENTER: PRODUCT GRID */}
                    <div className="lg:col-span-5">
                        {loadingProducts ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[1, 2, 3, 4].map((n) => (
                                    <div
                                        key={n}
                                        className="aspect-[3/4] rounded-2xl bg-[#1E1817] border border-gold/10 animate-pulse"
                                    />
                                ))}
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="bg-[#1E1817] border border-gold/20 rounded-2xl p-12 text-center space-y-4">
                                <p className="font-heading text-2xl text-ivory">No matching sarees found</p>
                                <p className="text-xs text-ivory/60">
                                    Try clearing or adjusting your category, palette, or price filters.
                                </p>
                                <button
                                    onClick={resetFilters}
                                    className="px-6 py-2.5 bg-gold text-charcoal text-[10px] font-bold uppercase tracking-widest rounded-md cursor-pointer"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {filteredProducts.map((product) => {
                                    const imgs = getProductImages(product);
                                    const thumb = imgs[0] || '/images/hero_saree_1773046351760.png';
                                    const isSelected = previewProduct?.id === product.id;
                                    const wishlisted = isWishlisted(product.id);

                                    return (
                                        <motion.div
                                            key={product.id}
                                            layout
                                            whileHover={{ y: -4 }}
                                            onClick={() => setSelectedProduct(product)}
                                            className={`group rounded-2xl overflow-hidden bg-[#1E1817] transition-all duration-300 cursor-pointer border ${
                                                isSelected
                                                    ? 'border-gold shadow-[0_0_25px_rgba(176,138,69,0.22)]'
                                                    : 'border-gold/15 hover:border-gold/50'
                                            }`}
                                        >
                                            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                                                <img
                                                    src={thumb}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent opacity-70" />

                                                {/* Top Badges & Actions */}
                                                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                                                    <span className="px-2.5 py-1 rounded-full bg-charcoal/80 backdrop-blur-sm border border-gold/30 text-[9px] font-bold uppercase tracking-wider text-gold">
                                                        {product.status === 'Live' ? 'In Stock' : product.status || 'Available'}
                                                    </span>
                                                    <div className="flex items-center gap-1.5">
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                toggleWishlist(product);
                                                            }}
                                                            aria-label="Toggle wishlist"
                                                            className={`w-8 h-8 rounded-full backdrop-blur-sm border flex items-center justify-center transition-colors cursor-pointer ${
                                                                wishlisted
                                                                    ? 'bg-maroon border-gold text-gold'
                                                                    : 'bg-charcoal/70 border-gold/25 text-ivory/80 hover:text-gold'
                                                            }`}
                                                        >
                                                            <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
                                                        </button>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setQuickViewProduct(product);
                                                            }}
                                                            aria-label="Quick view"
                                                            className="w-8 h-8 rounded-full bg-charcoal/70 backdrop-blur-sm border border-gold/25 text-ivory/80 hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
                                                        >
                                                            <Eye size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 space-y-1.5">
                                                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gold block">
                                                    {product.category || 'Exclusive'}
                                                </span>
                                                <h3 className="font-heading text-xl text-ivory group-hover:text-gold transition-colors truncate">
                                                    {product.name}
                                                </h3>
                                                <div className="flex items-center justify-between pt-1">
                                                    <span className="text-sm font-bold text-ivory/90">
                                                        ₹ {Number(product.cost || 0).toLocaleString('en-IN')}
                                                    </span>
                                                    <span className="text-[10px] uppercase tracking-widest text-gold/80">
                                                        {isSelected ? 'Selected' : 'Preview →'}
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* RIGHT PREVIEW PANEL */}
                    <div className="lg:col-span-4 lg:sticky lg:top-24">
                        <AnimatePresence mode="wait">
                            {previewProduct ? (
                                <motion.div
                                    key={previewProduct.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-[#1E1817] border border-gold/30 rounded-2xl overflow-hidden shadow-2xl"
                                >
                                    <div className="relative aspect-[4/4.3] bg-charcoal overflow-hidden">
                                        <img
                                            src={previewImages[0] || '/images/hero_saree_1773046351760.png'}
                                            alt={previewProduct.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1817] via-transparent to-transparent" />
                                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                                            <span className="px-3 py-1 rounded-full bg-maroon/90 border border-gold/40 text-[9px] font-bold uppercase tracking-widest text-gold">
                                                {previewProduct.category || 'Silk Saree'}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-emerald-300 font-semibold">
                                                <CheckCircle2 size={12} />
                                                {previewProduct.status === 'Live' ? 'In Stock' : 'Available'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-5">
                                        <div>
                                            <h3 className="font-heading text-3xl text-ivory leading-tight">
                                                {previewProduct.name}
                                            </h3>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-2xl font-heading text-gold font-bold">
                                                    ₹ {Number(previewProduct.cost || 0).toLocaleString('en-IN')}
                                                </span>
                                                <span className="text-[11px] uppercase tracking-widest text-ivory/60">
                                                    Palette: <strong className="text-ivory">{previewColor}</strong>
                                                </span>
                                            </div>
                                        </div>

                                        <p className="text-xs text-ivory/70 leading-relaxed line-clamp-3">
                                            {previewProduct.description ||
                                                'Handcrafted pure silk saree woven with authentic zari motifs and accompanied by an unstitched matching blouse piece.'}
                                        </p>

                                        <div className="pt-2">
                                            <button
                                                onClick={() => navigate(`/product/${previewProduct.id}`)}
                                                className="w-full py-3 px-4 rounded-lg border border-gold/45 text-gold hover:bg-gold hover:text-charcoal text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer"
                                            >
                                                <span>View Details</span>
                                                <ArrowUpRight size={14} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => addToCart(previewProduct)}
                                            className="w-full py-4 rounded-lg bg-gold hover:bg-ivory text-charcoal font-bold text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-2.5 transition-all shadow-lg cursor-pointer"
                                        >
                                            <ShoppingBag size={15} />
                                            Add to Cart
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="bg-[#1E1817] border border-gold/20 rounded-2xl p-8 text-center text-ivory/60 text-sm">
                                    Select a saree from the grid to preview its details and 3D drape.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Quick View Modal */}
            <AnimatePresence>
                {quickViewProduct && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setQuickViewProduct(null)}
                        className="fixed inset-0 z-[75] bg-charcoal/85 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#1E1817] border border-gold/30 rounded-2xl max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 text-ivory shadow-2xl relative"
                        >
                            <button
                                onClick={() => setQuickViewProduct(null)}
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-charcoal/80 text-ivory hover:text-gold flex items-center justify-center cursor-pointer"
                            >
                                <X size={18} />
                            </button>

                            <div className="aspect-[3/4] bg-charcoal">
                                <img
                                    src={getProductImages(quickViewProduct)[0] || '/images/hero_saree_1773046351760.png'}
                                    alt={quickViewProduct.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="p-8 flex flex-col justify-between space-y-6">
                                <div className="space-y-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold">
                                        {quickViewProduct.category}
                                    </span>
                                    <h3 className="font-heading text-3xl text-ivory">{quickViewProduct.name}</h3>
                                    <p className="text-2xl font-heading text-gold font-bold">
                                        ₹ {Number(quickViewProduct.cost || 0).toLocaleString('en-IN')}
                                    </p>
                                    <p className="text-xs text-ivory/75 leading-relaxed pt-2">
                                        {quickViewProduct.description || 'Authentic handwoven silk saree with pure zari work.'}
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <button
                                        onClick={() => {
                                            addToCart(quickViewProduct);
                                            setQuickViewProduct(null);
                                        }}
                                        className="w-full py-3.5 bg-gold text-charcoal rounded-lg text-xs font-bold uppercase tracking-[0.2em] hover:bg-ivory transition-colors cursor-pointer"
                                    >
                                        Add to Cart
                                    </button>
                                    <button
                                        onClick={() => {
                                            setQuickViewProduct(null);
                                            navigate(`/product/${quickViewProduct.id}`);
                                        }}
                                        className="w-full py-3 border border-gold/40 text-gold rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-gold/10 cursor-pointer"
                                    >
                                        View Full Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default DarkLuxuryStore;
