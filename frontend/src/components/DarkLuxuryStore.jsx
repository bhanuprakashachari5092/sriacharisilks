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
    ChevronLeft,
    ChevronRight,
    Sparkles,
    ShieldCheck,
    Truck,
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
    const [quickViewImageIndex, setQuickViewImageIndex] = useState(0);

    useEffect(() => {
        setQuickViewImageIndex(0);
    }, [quickViewProduct?.id]);

    useEffect(() => {
        if (!quickViewProduct) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setQuickViewProduct(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [quickViewProduct]);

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
            className="py-24 bg-[#140F0E] text-ivory border-t border-gold/15 relative overflow-hidden"
        >
            {/* Ambient Royal Maroon & Gold Glass Backdrop */}
            <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 18% 22%, rgba(82, 18, 29, 0.55), transparent 48%), radial-gradient(circle at 82% 75%, rgba(176, 138, 69, 0.16), transparent 48%)'
                }}
            />
            <div className="lux-container relative z-10">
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
                        className={`lg:col-span-3 glass-panel rounded-2xl p-6 space-y-8 ${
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
                                            className={`group rounded-2xl overflow-hidden glass-card transition-all duration-300 cursor-pointer ${
                                                isSelected
                                                    ? 'border-[#D8BE86] shadow-[0_0_28px_rgba(216,190,134,0.25)]'
                                                    : 'hover:border-[#D8BE86]/55'
                                            }`}
                                        >
                                            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                                                <img
                                                    src={thumb}
                                                    alt={product.name}
                                                    loading="lazy"
                                                    decoding="async"
                                                    referrerPolicy="no-referrer"
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-transparent opacity-70" />

                                                {/* Top Badges & Actions */}
                                                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                                                    <span
                                                        className={`px-2.5 py-1 rounded-full backdrop-blur-sm border text-[9px] font-bold uppercase tracking-wider ${
                                                            product.status === 'Sold'
                                                                ? 'bg-red-950/85 border-red-400/50 text-red-200'
                                                                : 'bg-charcoal/80 border-gold/30 text-gold'
                                                        }`}
                                                    >
                                                        {product.status === 'Sold'
                                                            ? 'Sold Out'
                                                            : product.status === 'Live'
                                                            ? 'In Stock'
                                                            : product.status || 'Available'}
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
                                                                navigate(`/product/${product.id}`);
                                                            }}
                                                            aria-label="View product page"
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
                                                    <span className="hidden lg:inline text-[10px] uppercase tracking-widest text-gold/80">
                                                        {isSelected ? 'Selected' : 'Preview →'}
                                                    </span>
                                                </div>

                                                {/* Mobile Direct Action Row */}
                                                <div className="grid grid-cols-2 gap-2 pt-2.5 lg:hidden">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigate(`/product/${product.id}`);
                                                        }}
                                                        className="py-2 px-3 rounded-lg glass-pill text-[10px] font-bold uppercase tracking-wider text-ivory hover:text-[#D8BE86] text-center cursor-pointer"
                                                    >
                                                        Details
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (product.status !== 'Sold') addToCart(product);
                                                        }}
                                                        disabled={product.status === 'Sold'}
                                                        className={`py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center ${
                                                            product.status === 'Sold'
                                                                ? 'bg-white/10 text-ivory/40 cursor-not-allowed'
                                                                : 'bg-[#D8BE86] text-charcoal cursor-pointer'
                                                        }`}
                                                    >
                                                        {product.status === 'Sold' ? 'Sold Out' : 'Add to Bag'}
                                                    </button>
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
                                    className="glass-panel rounded-2xl overflow-hidden"
                                >
                                    <div className="relative aspect-[4/4.3] bg-charcoal overflow-hidden">
                                        <img
                                            src={previewImages[0] || '/images/hero_saree_1773046351760.png'}
                                            alt={previewProduct.name}
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1817] via-transparent to-transparent" />
                                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                                            <span className="px-3 py-1 rounded-full bg-maroon/90 border border-gold/40 text-[9px] font-bold uppercase tracking-widest text-gold">
                                                {previewProduct.category || 'Silk Saree'}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-semibold ${
                                                    previewProduct.status === 'Sold' ? 'text-red-300' : 'text-emerald-300'
                                                }`}
                                            >
                                                <CheckCircle2 size={12} />
                                                {previewProduct.status === 'Sold'
                                                    ? 'Sold Out'
                                                    : previewProduct.status === 'Live'
                                                    ? 'In Stock'
                                                    : 'Available'}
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
                                            onClick={() => {
                                                if (previewProduct.status !== 'Sold') addToCart(previewProduct);
                                            }}
                                            disabled={previewProduct.status === 'Sold'}
                                            className={`w-full py-4 rounded-lg font-bold text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-2.5 transition-all shadow-lg ${
                                                previewProduct.status === 'Sold'
                                                    ? 'bg-white/10 text-ivory/40 cursor-not-allowed'
                                                    : 'bg-gold hover:bg-ivory text-charcoal cursor-pointer'
                                            }`}
                                        >
                                            <ShoppingBag size={15} />
                                            {previewProduct.status === 'Sold' ? 'Sold Out' : 'Add to Cart'}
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

            {/* Full-Screen Product Showcase Modal */}
            <AnimatePresence>
                {quickViewProduct && (() => {
                    const qImages = getProductImages(quickViewProduct);
                    const gallery = qImages.length > 0 ? qImages : ['/images/hero_saree_1773046351760.png'];
                    const activeImg = gallery[quickViewImageIndex] || gallery[0];
                    const qColor = inferProductColor(quickViewProduct);
                    const qWishlisted = isWishlisted(quickViewProduct.id);

                    return (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[80] w-screen h-screen bg-[#120E0D] text-ivory overflow-y-auto"
                        >
                            {/* Sticky Top Bar */}
                            <div className="sticky top-0 z-20 bg-[#120E0D]/90 backdrop-blur-md border-b border-gold/20 px-6 py-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="px-3 py-1 rounded-full bg-maroon border border-gold/40 text-[10px] font-bold uppercase tracking-widest text-gold">
                                        {quickViewProduct.status === 'Live' ? 'In Stock' : quickViewProduct.status || 'Available'}
                                    </span>
                                    <span className="text-xs uppercase tracking-[0.25em] text-ivory/60 hidden sm:inline">
                                        {quickViewProduct.category || 'Heritage Silk'} {quickViewProduct.sno ? `• S.No ${quickViewProduct.sno}` : ''}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setQuickViewProduct(null)}
                                    className="px-4 py-2 rounded-full bg-charcoal border border-gold/35 text-ivory hover:bg-gold hover:text-charcoal flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                                >
                                    <span>Close</span>
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Full-Screen 2-Column Content */}
                            <div className="lux-container py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                                {/* Left: Large Multi-Image Gallery */}
                                <div className="lg:col-span-6 space-y-4">
                                    <div className="relative aspect-[3/4] max-h-[72vh] w-full rounded-2xl overflow-hidden bg-charcoal border border-gold/30 shadow-2xl">
                                        <img
                                            src={activeImg}
                                            alt={quickViewProduct.name}
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover"
                                        />
                                        {gallery.length > 1 && (
                                            <>
                                                <button
                                                    onClick={() => setQuickViewImageIndex((i) => (i === 0 ? gallery.length - 1 : i - 1))}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/80 border border-gold/30 text-ivory hover:text-gold flex items-center justify-center cursor-pointer"
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <button
                                                    onClick={() => setQuickViewImageIndex((i) => (i === gallery.length - 1 ? 0 : i + 1))}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/80 border border-gold/30 text-ivory hover:text-gold flex items-center justify-center cursor-pointer"
                                                >
                                                    <ChevronRight size={20} />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {gallery.length > 1 && (
                                        <div className="flex gap-3 overflow-x-auto pb-1">
                                            {gallery.map((imgUrl, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setQuickViewImageIndex(idx)}
                                                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                                                        quickViewImageIndex === idx ? 'border-gold scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                                                    }`}
                                                >
                                                    <img src={imgUrl} alt={`Angle ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Right: Full Description & All Features */}
                                <div className="lg:col-span-6 space-y-8">
                                    <div className="space-y-3 border-b border-gold/15 pb-6">
                                        <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#D8BE86] block">
                                            {quickViewProduct.category || 'Exclusive Silk'} • Palette: {qColor}
                                        </span>
                                        <h2 className="font-heading text-4xl md:text-5xl text-ivory leading-tight uppercase">
                                            {quickViewProduct.name}
                                        </h2>
                                        <div className="flex items-baseline gap-4 pt-2">
                                            <span className="text-3xl md:text-4xl font-heading text-gold font-bold">
                                                ₹ {Number(quickViewProduct.cost || 0).toLocaleString('en-IN')}
                                            </span>
                                            <span className="text-xs text-emerald-300 font-semibold uppercase tracking-widest flex items-center gap-1.5">
                                                <CheckCircle2 size={14} />
                                                Ready to Ship
                                            </span>
                                        </div>
                                    </div>

                                    {/* Full Description */}
                                    <div className="space-y-3">
                                        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
                                            Full Description
                                        </h3>
                                        <p className="text-sm md:text-base text-ivory/85 leading-relaxed font-light">
                                            {quickViewProduct.description ||
                                                'Masterfully handwoven pure mulberry silk saree featuring authentic antique gold zari craftsmanship, rich border detailing, and an intricately designed pallu created for weddings, festivals, and heirloom occasions.'}
                                        </p>
                                    </div>

                                    {/* Features & Specifications */}
                                    <div className="space-y-4">
                                        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
                                            Saree Features & Specifications
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                                            <div className="p-4 rounded-xl bg-[#1E1817] border border-gold/20 flex items-start gap-3">
                                                <Sparkles size={16} className="text-gold shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="text-ivory block">100% Pure Mulberry Silk</strong>
                                                    <span className="text-ivory/65">Authentic handloom weave with natural silk lustre</span>
                                                </div>
                                            </div>
                                            <div className="p-4 rounded-xl bg-[#1E1817] border border-gold/20 flex items-start gap-3">
                                                <ShieldCheck size={16} className="text-gold shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="text-ivory block">Pure Antique Gold Zari</strong>
                                                    <span className="text-ivory/65">Traditional korvai border & ornate brocade pallu</span>
                                                </div>
                                            </div>
                                            <div className="p-4 rounded-xl bg-[#1E1817] border border-gold/20 flex items-start gap-3">
                                                <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="text-ivory block">Includes Blouse Piece</strong>
                                                    <span className="text-ivory/65">6.2m total length (5.35m saree + 0.85m unstitched blouse)</span>
                                                </div>
                                            </div>
                                            <div className="p-4 rounded-xl bg-[#1E1817] border border-gold/20 flex items-start gap-3">
                                                <Truck size={16} className="text-gold shrink-0 mt-0.5" />
                                                <div>
                                                    <strong className="text-ivory block">Complimentary Shipping</strong>
                                                    <span className="text-ivory/65">Express insured delivery & WhatsApp order support</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="pt-4 space-y-3">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => {
                                                    addToCart(quickViewProduct);
                                                    setQuickViewProduct(null);
                                                }}
                                                className="flex-1 py-4 bg-gold text-charcoal rounded-xl text-xs font-bold uppercase tracking-[0.22em] hover:bg-ivory transition-colors flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                <ShoppingBag size={16} />
                                                Add to Cart
                                            </button>
                                            <button
                                                onClick={() => toggleWishlist(quickViewProduct)}
                                                className={`px-5 py-4 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                                                    qWishlisted
                                                        ? 'bg-maroon border-gold text-gold'
                                                        : 'border-gold/35 text-ivory hover:border-gold hover:text-gold'
                                                }`}
                                                aria-label="Toggle wishlist"
                                            >
                                                <Heart size={18} fill={qWishlisted ? 'currentColor' : 'none'} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setQuickViewProduct(null);
                                                navigate(`/product/${quickViewProduct.id}`);
                                            }}
                                            className="w-full py-3.5 border border-gold/40 text-gold rounded-xl text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-gold/10 flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <span>Open Product Page & Order via WhatsApp</span>
                                            <ArrowUpRight size={15} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })()}
            </AnimatePresence>
        </section>
    );
};

export default DarkLuxuryStore;
