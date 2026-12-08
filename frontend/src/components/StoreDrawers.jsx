import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Heart, ShoppingBag, Trash2, Plus, Minus, Send, Sparkles, ArrowRight, User, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, getProductImages } from '../context/StoreContext';
import { addBooking, getWhatsAppNumber } from '../lib/sheetsApi';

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
    const [checkoutError, setCheckoutError] = useState('');
    const [isSubmittingCart, setIsSubmittingCart] = useState(false);
    const [showCheckoutForm, setShowCheckoutForm] = useState(false);

    const searchResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return products.slice(0, 6);
        return products.filter((p) => {
            const haystack = `${p.name || ''} ${p.category || ''} ${p.description || ''} ${p.sno || ''}`.toLowerCase();
            return haystack.includes(q);
        });
    }, [products, searchQuery]);

    const handleWhatsAppCheckout = async (e) => {
        if (e) e.preventDefault();
        setCheckoutError('');

        if (!customerName.trim() || !customerPhone.trim() || !addressDetails.trim()) {
            setCheckoutError('Please enter your full name, WhatsApp/mobile number, and delivery address.');
            return;
        }
        if (cart.length === 0) return;

        setIsSubmittingCart(true);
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
        } finally {
            setIsSubmittingCart(false);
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
        const phoneNumber = getWhatsAppNumber();
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
        setShowCheckoutForm(false);
        setCustomerName('');
        setCustomerPhone('');
        setAddressDetails('');
        setCheckoutError('');
    };

    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

    return (
        <>
            {/* Search Modal */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
                        onClick={() => setIsSearchOpen(false)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -18, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -18, scale: 0.98 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl glass-panel rounded-2xl overflow-hidden text-ivory"
                        >
                            <div className="flex items-center gap-4 px-6 py-5 border-b border-[#D8BE86]/20 bg-gradient-to-r from-[#351018]/60 to-transparent">
                                <Search size={18} className="text-[#D8BE86] shrink-0" />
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
                                    className="glass-pill p-2 rounded-full text-ivory/70 hover:text-[#D8BE86] transition-colors cursor-pointer"
                                    aria-label="Close search"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
                                {searchResults.length === 0 ? (
                                    <p className="text-center py-12 text-sm text-ivory/50 font-body">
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
                                                className="w-full flex items-center gap-4 p-3 rounded-xl glass-card hover:border-[#D8BE86]/50 transition-all text-left group cursor-pointer"
                                            >
                                                <img
                                                    src={thumb}
                                                    alt={p.name}
                                                    referrerPolicy="no-referrer"
                                                    className="w-14 h-16 object-cover rounded-lg border border-[#D8BE86]/25 shrink-0"
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8BE86] font-bold block">
                                                        {p.category || 'Exclusive'}
                                                    </span>
                                                    <h4 className="font-heading text-lg text-ivory group-hover:text-[#D8BE86] truncate transition-colors">
                                                        {p.name}
                                                    </h4>
                                                    <span className="text-xs text-ivory/75 font-body">
                                                        ₹ {Number(p.cost || 0).toLocaleString('en-IN')}
                                                    </span>
                                                </div>
                                                <ArrowRight size={16} className="text-[#D8BE86] opacity-0 group-hover:opacity-100 transition-opacity" />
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
                        className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-md flex justify-end"
                        onClick={() => setIsWishlistOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-[#140F0E]/88 backdrop-blur-2xl border-l border-[#D8BE86]/25 h-full flex flex-col text-ivory shadow-[0_0_80px_rgba(0,0,0,0.85)]"
                        >
                            <div className="px-6 py-5 bg-gradient-to-r from-[#351018]/80 via-[#52121D]/65 to-transparent border-b border-[#D8BE86]/20 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Heart size={18} className="text-[#D8BE86]" />
                                    <div>
                                        <span className="text-[9px] uppercase tracking-[0.35em] text-[#D8BE86] font-bold block">
                                            Curated Archive
                                        </span>
                                        <h3 className="font-heading text-2xl text-ivory tracking-wide uppercase leading-none mt-0.5">
                                            Wishlist ({wishlist.length})
                                        </h3>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsWishlistOpen(false)}
                                    className="glass-pill p-2 rounded-full text-ivory/75 hover:text-[#D8BE86] transition-colors cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {wishlist.length === 0 ? (
                                    <div className="text-center py-20 text-ivory/50 text-sm font-body">
                                        Your curated wishlist is empty.
                                    </div>
                                ) : (
                                    wishlist.map((item) => {
                                        const thumb = getProductImages(item)[0] || '/images/hero_saree_1773046351760.png';
                                        return (
                                            <div
                                                key={item.id}
                                                className="flex gap-4 p-4 rounded-2xl glass-card"
                                            >
                                                <img
                                                    src={thumb}
                                                    alt={item.name}
                                                    referrerPolicy="no-referrer"
                                                    onClick={() => {
                                                        setIsWishlistOpen(false);
                                                        navigate(`/product/${item.id}`);
                                                    }}
                                                    className="w-20 h-24 object-cover rounded-xl cursor-pointer border border-[#D8BE86]/25"
                                                />
                                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                                    <div>
                                                        <span className="text-[9px] uppercase tracking-[0.25em] text-[#D8BE86] font-bold">
                                                            {item.category}
                                                        </span>
                                                        <h4 className="font-heading text-lg text-ivory truncate">
                                                            {item.name}
                                                        </h4>
                                                        <p className="text-xs text-[#D8BE86] font-bold mt-1">
                                                            ₹ {Number(item.cost || 0).toLocaleString('en-IN')}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-3">
                                                        <button
                                                            onClick={() => {
                                                                addToCart(item);
                                                                setIsWishlistOpen(false);
                                                            }}
                                                            className="px-3.5 py-1.5 bg-[#D8BE86] text-charcoal text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-ivory transition-colors cursor-pointer"
                                                        >
                                                            Move to Bag
                                                        </button>
                                                        <button
                                                            onClick={() => toggleWishlist(item)}
                                                            className="glass-pill p-1.5 rounded-full text-ivory/60 hover:text-red-400 transition-colors cursor-pointer"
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

            {/* Luxury Glassmorphic Cart Drawer */}
            <AnimatePresence>
                {isCartOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[70] bg-charcoal/80 backdrop-blur-md flex justify-end"
                        onClick={() => setIsCartOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-[#140F0E]/88 backdrop-blur-2xl border-l border-[#D8BE86]/25 h-full flex flex-col text-ivory shadow-[0_0_80px_rgba(0,0,0,0.85)]"
                        >
                            {/* Top Header */}
                            <div className="px-6 py-5 bg-gradient-to-r from-[#351018]/85 via-[#52121D]/70 to-transparent border-b border-[#D8BE86]/20 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <ShoppingBag size={18} className="text-[#D8BE86]" />
                                    <div>
                                        <span className="text-[9px] uppercase tracking-[0.35em] text-[#D8BE86] font-bold block">
                                            Sri Achari Silks Atelier
                                        </span>
                                        <h3 className="font-heading text-2xl text-ivory tracking-wide uppercase leading-none mt-0.5">
                                            Shopping Bag ({totalItems})
                                        </h3>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="glass-pill p-2 rounded-full text-ivory/75 hover:text-[#D8BE86] transition-colors cursor-pointer"
                                    aria-label="Close bag"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Items List */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {cart.length === 0 ? (
                                    <div className="text-center py-20 space-y-4">
                                        <div className="w-14 h-14 rounded-full glass-pill flex items-center justify-center mx-auto text-[#D8BE86]">
                                            <ShoppingBag size={22} />
                                        </div>
                                        <p className="font-heading text-2xl text-ivory">Your Bag is Empty</p>
                                        <p className="text-xs text-ivory/55 font-body max-w-xs mx-auto">
                                            Explore our handwoven Kanchipuram, Banarasi, and Bridal collections to add heirloom pieces.
                                        </p>
                                    </div>
                                ) : (
                                    cart.map((item) => {
                                        const p = item.product;
                                        const thumb = getProductImages(p)[0] || '/images/hero_saree_1773046351760.png';
                                        const cfg = item.blouseConfig;
                                        return (
                                            <div
                                                key={item.cartItemId}
                                                className="p-4 rounded-2xl glass-card space-y-3"
                                            >
                                                <div className="flex gap-4">
                                                    <img
                                                        src={thumb}
                                                        alt={p.name}
                                                        referrerPolicy="no-referrer"
                                                        className="w-20 h-24 object-cover rounded-xl border border-[#D8BE86]/25 shrink-0"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <span className="text-[9px] uppercase tracking-[0.25em] text-[#D8BE86] font-bold">
                                                            {p.category} {p.sno ? `• S.No ${p.sno}` : ''}
                                                        </span>
                                                        <h4 className="font-heading text-lg text-ivory truncate">
                                                            {p.name}
                                                        </h4>
                                                        <p className="text-xs text-[#D8BE86] font-bold mt-1">
                                                            ₹ {Number(p.cost || 0).toLocaleString('en-IN')}
                                                        </p>
                                                        <div className="flex items-center gap-2.5 mt-3">
                                                            <button
                                                                onClick={() => updateCartQuantity(item.cartItemId, -1)}
                                                                className="w-7 h-7 rounded-full glass-pill flex items-center justify-center hover:bg-[#D8BE86] hover:text-charcoal transition-colors cursor-pointer"
                                                            >
                                                                <Minus size={12} />
                                                            </button>
                                                            <span className="text-xs font-bold px-1">{item.quantity}</span>
                                                            <button
                                                                onClick={() => updateCartQuantity(item.cartItemId, 1)}
                                                                className="w-7 h-7 rounded-full glass-pill flex items-center justify-center hover:bg-[#D8BE86] hover:text-charcoal transition-colors cursor-pointer"
                                                            >
                                                                <Plus size={12} />
                                                            </button>
                                                            <button
                                                                onClick={() => removeFromCart(item.cartItemId)}
                                                                className="ml-auto glass-pill p-1.5 rounded-full text-ivory/50 hover:text-red-400 transition-colors cursor-pointer"
                                                                aria-label="Remove item"
                                                            >
                                                                <Trash2 size={13} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {cfg && (
                                                    <div className="pt-2.5 border-t border-[#D8BE86]/15 text-[11px] text-ivory/70 space-y-1">
                                                        <div className="flex items-center gap-1.5 text-[#D8BE86] font-semibold uppercase tracking-wider text-[9px]">
                                                            <Sparkles size={10} />
                                                            Blouse Piece Included
                                                        </div>
                                                        <p className="text-[11px] text-ivory/65">
                                                            {cfg.style} • {cfg.neck} • {cfg.sleeve}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {/* Footer / Concierge Checkout */}
                            {cart.length > 0 && (
                                <div className="p-6 border-t border-[#D8BE86]/20 bg-[#1A1413]/90 backdrop-blur-xl space-y-4">
                                    <div className="space-y-1.5 text-xs">
                                        <div className="flex items-center justify-between text-ivory/60">
                                            <span className="uppercase tracking-widest text-[10px]">Express Insured Shipping</span>
                                            <span className="text-[#D8BE86] font-semibold uppercase tracking-wider text-[10px]">Complimentary</span>
                                        </div>
                                        <div className="flex items-center justify-between pt-1">
                                            <span className="uppercase tracking-widest text-ivory/75 text-xs font-bold">Total</span>
                                            <span className="font-heading text-3xl text-[#D8BE86] font-bold">
                                                ₹ {cartTotal.toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    </div>

                                    {showCheckoutForm ? (
                                        <form onSubmit={handleWhatsAppCheckout} className="space-y-3 pt-1">
                                            {checkoutError && (
                                                <div className="px-3.5 py-2 rounded-lg bg-red-950/60 border border-red-400/40 text-red-200 text-[11px]">
                                                    {checkoutError}
                                                </div>
                                            )}
                                            <div className="relative">
                                                <User size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D8BE86]" />
                                                <input
                                                    type="text"
                                                    value={customerName}
                                                    onChange={(e) => setCustomerName(e.target.value)}
                                                    placeholder="Full Name"
                                                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal/70 border border-[#D8BE86]/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-[#D8BE86]"
                                                />
                                            </div>
                                            <div className="relative">
                                                <Phone size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D8BE86]" />
                                                <input
                                                    type="tel"
                                                    value={customerPhone}
                                                    onChange={(e) => setCustomerPhone(e.target.value)}
                                                    placeholder="WhatsApp / Mobile Number"
                                                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal/70 border border-[#D8BE86]/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-[#D8BE86]"
                                                />
                                            </div>
                                            <div className="relative">
                                                <MapPin size={13} className="absolute left-3.5 top-3 text-[#D8BE86]" />
                                                <textarea
                                                    value={addressDetails}
                                                    onChange={(e) => setAddressDetails(e.target.value)}
                                                    placeholder="Delivery address & pincode..."
                                                    rows={2}
                                                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-charcoal/70 border border-[#D8BE86]/25 text-ivory placeholder:text-ivory/40 text-xs outline-none focus:border-[#D8BE86] resize-none"
                                                />
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    type="submit"
                                                    disabled={isSubmittingCart}
                                                    className="flex-1 py-3.5 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-95 disabled:opacity-60 text-white rounded-xl text-[11px] font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                                                >
                                                    <Send size={14} />
                                                    <span>{isSubmittingCart ? 'Confirming...' : 'Order via WhatsApp'}</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setShowCheckoutForm(false);
                                                        setCheckoutError('');
                                                    }}
                                                    className="px-4 py-3.5 glass-pill rounded-xl text-[10px] font-bold uppercase tracking-widest text-ivory/75 hover:text-ivory cursor-pointer"
                                                >
                                                    Back
                                                </button>
                                            </div>
                                        </form>
                                    ) : (
                                        <div className="space-y-3">
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => setShowCheckoutForm(true)}
                                                    className="flex-1 py-3.5 bg-[#D8BE86] hover:bg-ivory text-charcoal rounded-xl text-xs font-bold uppercase tracking-[0.2em] transition-colors shadow-lg cursor-pointer"
                                                >
                                                    Proceed to Order
                                                </button>
                                                <button
                                                    onClick={clearCart}
                                                    className="px-4 py-3.5 glass-pill rounded-xl text-[10px] font-bold uppercase tracking-widest text-ivory/65 hover:text-red-400 transition-colors cursor-pointer"
                                                >
                                                    Clear
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-center gap-2 text-[9px] uppercase tracking-widest text-ivory/45">
                                                <ShieldCheck size={12} className="text-[#D8BE86]" />
                                                <span>Authentic Pure Silk • Direct Atelier Dispatch</span>
                                            </div>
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
