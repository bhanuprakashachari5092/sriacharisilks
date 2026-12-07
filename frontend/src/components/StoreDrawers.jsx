import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Heart, ShoppingBag, Trash2, Plus, Minus, Send, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, getProductImages } from '../context/StoreContext';
import { addBooking } from '../lib/sheetsApi';

const StoreDrawers = () => {
    const navigate = useNavigate();
    const {
        products,
        wishlist,
        toggleWishlist,
        cart,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen
    } = useStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [addressDetails, setAddressDetails] = useState('');
    const [showCheckoutForm, setShowCheckoutForm] = useState(false);

    const searchResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return products.slice(0, 6);
        return products.filter((p) => {
            const haystack = `${p.name || ''} ${p.category || ''} ${p.description || ''} ${p.sno || ''}`.toLowerCase();
            return haystack.includes(q);
        });
    }, [products, searchQuery]);

    const handleWhatsAppCheckout = async () => {
        if (!customerName.trim() || !customerPhone.trim() || !addressDetails.trim()) {
            alert('Please enter your name, phone number, and delivery address.');
            return;
        }
        if (cart.length === 0) return;

        // Log each booked item to Google Sheets (Bookings tab)
        try {
            await Promise.all(
                cart.map((item) => {
                    const p = item.product;
                    const cfg = item.blouseConfig;
                    const thumb = getProductImages(p)[0] || '';
                    return addBooking({
                        product_id: p.id,
                        product_name: `${p.name} (x${item.quantity})`,
                        sno: p.sno || '',
                        cost: Number(p.cost || 0) * item.quantity,
                        image: thumb,
                        customer_name: customerName.trim(),
                        phone: customerPhone.trim(),
                        address: addressDetails.trim(),
                        blouse_config: cfg
                            ? `${cfg.style} | ${cfg.neck} | ${cfg.sleeve} | ${cfg.back}`
                            : 'Standard',
                        status: 'New'
                    });
                })
            );
        } catch (err) {
            console.error('Error logging cart booking:', err);
        }

        const lines = cart.map((item, idx) => {
            const p = item.product;
            const cfg = item.blouseConfig;
            const blouseSummary = cfg
                ? `   Blouse: ${cfg.style} | Neck: ${cfg.neck} | Sleeve: ${cfg.sleeve} | Back: ${cfg.back}`
                : '';
            return `${idx + 1}. *${p.name}* (S.No: ${p.sno || 'N/A'}) x ${item.quantity} — ₹${(Number(p.cost || 0) * item.quantity).toLocaleString('en-IN')}\n${blouseSummary}`;
        });

        const message = `*Hello Sri Achari Silks*,\n\nI would like to place an order:\n\n*Customer:* ${customerName.trim()}\n*Phone:* ${customerPhone.trim()}\n\n${lines.join('\n\n')}\n\n*Total Value:* ₹${cartTotal.toLocaleString('en-IN')}\n\n*Delivery Address & Pincode:*\n${addressDetails}`;
        const url = `https://wa.me/918985541157?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
        setShowCheckoutForm(false);
        setCustomerName('');
        setCustomerPhone('');
        setAddressDetails('');
    };

    return (
        <>
            {/* Search Modal */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-charcoal/85 backdrop-blur-md flex items-start justify-center pt-24 px-4"
                        onClick={() => setIsSearchOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl bg-[#1F1817] border border-gold/25 rounded-2xl shadow-2xl overflow-hidden text-ivory"
                        >
                            <div className="flex items-center gap-4 px-6 py-5 border-b border-gold/15">
                                <Search size={20} className="text-gold shrink-0" />
                                <input
                                    type="text"
                                    autoFocus
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search Kanchipuram, Bridal, Zari, S.No..."
                                    className="w-full bg-transparent text-ivory placeholder:text-ivory/40 outline-none text-sm font-body"
                                />
                                <button
                                    onClick={() => setIsSearchOpen(false)}
                                    className="p-2 text-ivory/60 hover:text-gold transition-colors"
                                    aria-label="Close search"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
                                {searchResults.length === 0 ? (
                                    <p className="text-center py-12 text-sm text-ivory/50">
                                        No sarees matched "{searchQuery}".
                                    </p>
                                ) : (
                                    searchResults.map((p) => {
                                        const thumb = getProductImages(p)[0] || '/images/hero_saree_1773046351760.png';
                                        return (
                                            <button
                                                key={p.id}
                                                onClick={() => {
                                                    setIsSearchOpen(false);
                                                    navigate(`/product/${p.id}`);
                                                }}
                                                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-burgundy/50 border border-transparent hover:border-gold/20 transition-all text-left group"
                                            >
                                                <img
                                                    src={thumb}
                                                    alt={p.name}
                                                    className="w-14 h-16 object-cover rounded-lg border border-gold/20 shrink-0"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-bold block">
                                                        {p.category || 'Exclusive'}
                                                    </span>
                                                    <h4 className="font-heading text-lg text-ivory group-hover:text-gold truncate transition-colors">
                                                        {p.name}
                                                    </h4>
                                                    <span className="text-xs text-ivory/70">
                                                        ₹ {Number(p.cost || 0).toLocaleString('en-IN')}
                                                    </span>
                                                </div>
                                                <ArrowRight size={16} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Wishlist Drawer */}
            <AnimatePresence>
                {isWishlistOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-sm flex justify-end"
                        onClick={() => setIsWishlistOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-[#1B1514] border-l border-gold/20 h-full flex flex-col text-ivory shadow-2xl"
                        >
                            <div className="px-6 py-6 border-b border-gold/15 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Heart size={18} className="text-gold" />
                                    <h3 className="font-heading text-2xl text-ivory tracking-wide uppercase">
                                        Wishlist ({wishlist.length})
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setIsWishlistOpen(false)}
                                    className="p-2 text-ivory/60 hover:text-gold transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {wishlist.length === 0 ? (
                                    <div className="text-center py-20 text-ivory/50 text-sm">
                                        Your curated wishlist is empty.
                                    </div>
                                ) : (
                                    wishlist.map((item) => {
                                        const thumb = getProductImages(item)[0] || '/images/hero_saree_1773046351760.png';
                                        return (
                                            <div
                                                key={item.id}
                                                className="flex gap-4 p-4 rounded-xl bg-burgundy/25 border border-gold/15"
                                            >
                                                <img
                                                    src={thumb}
                                                    alt={item.name}
                                                    onClick={() => {
                                                        setIsWishlistOpen(false);
                                                        navigate(`/product/${item.id}`);
                                                    }}
                                                    className="w-20 h-24 object-cover rounded-lg cursor-pointer border border-gold/20"
                                                />
                                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                                    <div>
                                                        <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-bold">
                                                            {item.category}
                                                        </span>
                                                        <h4 className="font-heading text-lg text-ivory truncate">
                                                            {item.name}
                                                        </h4>
                                                        <p className="text-xs text-ivory/80 font-semibold mt-1">
                                                            ₹ {Number(item.cost || 0).toLocaleString('en-IN')}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-3">
                                                        <button
                                                            onClick={() => {
                                                                addToCart(item);
                                                                setIsWishlistOpen(false);
                                                            }}
                                                            className="px-3 py-1.5 bg-gold text-charcoal text-[10px] font-bold uppercase tracking-widest rounded hover:bg-ivory transition-colors"
                                                        >
                                                            Add to Cart
                                                        </button>
                                                        <button
                                                            onClick={() => toggleWishlist(item)}
                                                            className="p-1.5 text-ivory/50 hover:text-red-400 transition-colors"
                                                            aria-label="Remove from wishlist"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Cart Drawer */}
            <AnimatePresence>
                {isCartOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-sm flex justify-end"
                        onClick={() => setIsCartOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-[#1B1514] border-l border-gold/20 h-full flex flex-col text-ivory shadow-2xl"
                        >
                            <div className="px-6 py-6 border-b border-gold/15 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <ShoppingBag size={18} className="text-gold" />
                                    <h3 className="font-heading text-2xl text-ivory tracking-wide uppercase">
                                        Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="p-2 text-ivory/60 hover:text-gold transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {cart.length === 0 ? (
                                    <div className="text-center py-20 text-ivory/50 text-sm">
                                        Your shopping bag is currently empty.
                                    </div>
                                ) : (
                                    cart.map((item) => {
                                        const p = item.product;
                                        const thumb = getProductImages(p)[0] || '/images/hero_saree_1773046351760.png';
                                        const cfg = item.blouseConfig;
                                        return (
                                            <div
                                                key={item.cartItemId}
                                                className="p-4 rounded-xl bg-burgundy/25 border border-gold/15 space-y-3"
                                            >
                                                <div className="flex gap-4">
                                                    <img
                                                        src={thumb}
                                                        alt={p.name}
                                                        className="w-20 h-24 object-cover rounded-lg border border-gold/20 shrink-0"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-bold">
                                                            {p.category}
                                                        </span>
                                                        <h4 className="font-heading text-lg text-ivory truncate">
                                                            {p.name}
                                                        </h4>
                                                        <p className="text-xs text-ivory/80 font-semibold mt-1">
                                                            ₹ {Number(p.cost || 0).toLocaleString('en-IN')}
                                                        </p>
                                                        <div className="flex items-center gap-3 mt-3">
                                                            <button
                                                                onClick={() => updateCartQuantity(item.cartItemId, -1)}
                                                                className="w-6 h-6 rounded border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
                                                            >
                                                                <Minus size={12} />
                                                            </button>
                                                            <span className="text-xs font-bold">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateCartQuantity(item.cartItemId, 1)}
                                                                className="w-6 h-6 rounded border border-gold/30 flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
                                                            >
                                                                <Plus size={12} />
                                                            </button>
                                                            <button
                                                                onClick={() => removeFromCart(item.cartItemId)}
                                                                className="ml-auto text-ivory/40 hover:text-red-400 transition-colors"
                                                                aria-label="Remove item"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {cfg && (
                                                    <div className="pt-2 border-t border-gold/10 text-[11px] text-ivory/70 space-y-1">
                                                        <div className="flex items-center gap-1.5 text-gold font-semibold uppercase tracking-wider text-[10px]">
                                                            <Sparkles size={11} />
                                                            Blouse Configuration
                                                        </div>
                                                        <p>
                                                            {cfg.style} • {cfg.neck} • {cfg.sleeve} • {cfg.back}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="p-6 border-t border-gold/15 bg-charcoal space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="uppercase tracking-widest text-ivory/60 text-xs">Total</span>
                                        <span className="font-heading text-2xl text-gold font-bold">
                                            ₹ {cartTotal.toLocaleString('en-IN')}
                                        </span>
                                    </div>

                                    {showCheckoutForm ? (
                                        <div className="space-y-2.5">
                                            <input
                                                type="text"
                                                value={customerName}
                                                onChange={(e) => setCustomerName(e.target.value)}
                                                placeholder="Full Name"
                                                className="w-full p-2.5 rounded-lg bg-burgundy/30 border border-gold/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-gold"
                                            />
                                            <input
                                                type="tel"
                                                value={customerPhone}
                                                onChange={(e) => setCustomerPhone(e.target.value)}
                                                placeholder="WhatsApp / Mobile Number"
                                                className="w-full p-2.5 rounded-lg bg-burgundy/30 border border-gold/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-gold"
                                            />
                                            <textarea
                                                value={addressDetails}
                                                onChange={(e) => setAddressDetails(e.target.value)}
                                                placeholder="Enter delivery address & pincode..."
                                                rows={2}
                                                className="w-full p-2.5 rounded-lg bg-burgundy/30 border border-gold/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-gold resize-none"
                                            />
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={handleWhatsAppCheckout}
                                                    className="flex-1 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-lg text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                                                >
                                                    <Send size={14} />
                                                    Order via WhatsApp
                                                </button>
                                                <button
                                                    onClick={() => setShowCheckoutForm(false)}
                                                    className="px-4 py-3 border border-gold/25 rounded-lg text-xs uppercase tracking-widest text-ivory/70 hover:text-ivory"
                                                >
                                                    Back
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => setShowCheckoutForm(true)}
                                                className="flex-1 py-3.5 bg-gold hover:bg-ivory text-charcoal rounded-lg text-xs font-bold uppercase tracking-[0.2em] transition-colors"
                                            >
                                                Proceed to Order
                                            </button>
                                            <button
                                                onClick={clearCart}
                                                className="px-4 py-3.5 border border-gold/20 rounded-lg text-[10px] uppercase tracking-widest text-ivory/60 hover:text-red-400 transition-colors"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default StoreDrawers;
