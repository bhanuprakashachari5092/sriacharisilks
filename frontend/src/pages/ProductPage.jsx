import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCollectionById, addBooking, getWhatsAppNumber } from '../lib/sheetsApi';
import { useStore } from '../context/StoreContext';
import { applySeo } from '../lib/seo';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ChevronLeft, ChevronRight, X, MapPin, Send, User, Phone, ShieldCheck } from 'lucide-react';

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useStore();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAdded, setIsAdded] = useState(false);
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [addressDetails, setAddressDetails] = useState('');
    const [formError, setFormError] = useState('');
    const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const data = await fetchCollectionById(id);
                setProduct(data);
            } catch (err) {
                console.error("Error fetching product:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        if (product?.name) {
            const firstImg = product.image ? product.image.split(',')[0].trim() : undefined;
            const catSlug = (product.category || 'collections').toLowerCase().replace(/\s+/g, '-');
            applySeo({
                title: `${product.name} — SRI ACHARI SILKS`,
                description: product.description || `${product.name} — Handwoven pure silk saree from Sri Achari Silks.`,
                path: `/product/${product.id}`,
                image: firstImg,
                type: 'product',
                jsonLd: [
                    {
                        '@context': 'https://schema.org',
                        '@type': 'Product',
                        name: product.name,
                        image: firstImg,
                        description: product.description || 'Handwoven pure mulberry silk saree with authentic antique gold zari.',
                        sku: product.sno ? `SAS-${product.sno}` : String(product.id),
                        brand: {
                            '@type': 'Brand',
                            name: 'SRI ACHARI SILKS'
                        },
                        offers: {
                            '@type': 'Offer',
                            url: `https://www.sriacharisilks.live/product/${product.id}`,
                            priceCurrency: 'INR',
                            price: Number(product.cost || 0),
                            availability:
                                product.status === 'Sold'
                                    ? 'https://schema.org/OutOfStock'
                                    : 'https://schema.org/InStock'
                        }
                    },
                    {
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sriacharisilks.live/' },
                            { '@type': 'ListItem', position: 2, name: product.category || 'Collections', item: `https://www.sriacharisilks.live/collections/${catSlug}` },
                            { '@type': 'ListItem', position: 3, name: product.name, item: `https://www.sriacharisilks.live/product/${product.id}` }
                        ]
                    }
                ]
            });
        }
    }, [product]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#120E0D] pt-28 pb-24 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-[#D8BE86] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-[#120E0D] text-ivory pt-28 pb-24 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl font-heading text-ivory mb-4">Product Not Found</h2>
                <button onClick={() => navigate('/collections')} className="glass-pill px-6 py-3 rounded-full text-[#D8BE86] font-bold uppercase text-xs tracking-widest cursor-pointer">
                    Return to Collections
                </button>
            </div>
        );
    }

    const imageUrls = product.image ? product.image.split(',') : [];
    
    // Support either pure multiple images or dynamic views if only 1 image provided
    const images = imageUrls.length > 1 
        ? imageUrls.map((url, idx) => ({ url, alt: `View ${idx + 1}`, filter: 'none', zoom: false }))
        : [
            { url: imageUrls[0], alt: 'Front Full View', filter: 'none', zoom: false },
            { url: imageUrls[0], alt: 'Detail View', filter: 'brightness(1.05) contrast(1.05)', zoom: true, origin: '50% 20%' },
            { url: imageUrls[0], alt: 'Pallu View', filter: 'sepia(0.05)', zoom: true, origin: '50% 80%' }
        ];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleBuyNow = () => {
        setIsAddressModalOpen(true);
    };

    const handleWhatsAppSubmit = async (e) => {
        if (e) e.preventDefault();
        setFormError('');

        if (!customerName.trim() || !customerPhone.trim() || !addressDetails.trim()) {
            setFormError("Please enter your full name, WhatsApp/mobile number, and delivery address.");
            return;
        }

        setIsSubmittingOrder(true);
        const firstImage = imageUrls[0] || '';
        try {
            await addBooking({
                product_id: product.id,
                product_name: product.name,
                sno: product.sno || '',
                cost: Number(product.cost || 0),
                image: firstImage,
                customer_name: customerName.trim(),
                phone: customerPhone.trim(),
                address: addressDetails.trim(),
                blouse_config: 'Standard Unstitched Blouse Piece',
                status: 'New'
            });
        } catch (err) {
            console.error('Failed to log booking to Google Sheets:', err);
        } finally {
            setIsSubmittingOrder(false);
        }

        const rawMessage = `*Hello Sri Achari Silks*,\n\nI want to order this beautiful saree:\n\n*Customer:* ${customerName.trim()}\n*Phone:* ${customerPhone.trim()}\n*Product Name:* ${product.name}\n*S.No:* ${product.sno}\n*Price:* ₹${Number(product.cost).toLocaleString('en-IN')}\n*Image Link:* ${firstImage}\n\n*My Delivery Address & Pincode:*\n${addressDetails}`;
        
        const phoneNumber = getWhatsAppNumber(); 
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(rawMessage)}`;
        
        window.open(url, '_blank');
        setIsAddressModalOpen(false);
        setCustomerName('');
        setCustomerPhone('');
        setAddressDetails('');
        setFormError('');
    };

    return (
        <div className="pt-14 pb-28 min-h-screen bg-[#120E0D] text-ivory relative overflow-hidden">
            {/* Ambient Royal Maroon & Gold Glow */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 20% 20%, rgba(82, 18, 29, 0.55), transparent 50%), radial-gradient(circle at 80% 75%, rgba(176, 138, 69, 0.14), transparent 50%)'
                }}
            />

            <div className="lux-container max-w-7xl mx-auto relative z-10">
                <button 
                    onClick={() => navigate(-1)}
                    className="glass-pill px-4 py-2 rounded-full inline-flex items-center gap-2 text-[#D8BE86] hover:text-ivory transition-colors text-[10px] font-bold uppercase tracking-[0.25em] mb-10 group cursor-pointer"
                >
                    <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Image Slider Gallery */}
                    <div className="space-y-5">
                        <div className="relative aspect-[3/4] bg-charcoal rounded-2xl overflow-hidden group shadow-2xl border border-[#D8BE86]/30">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentImageIndex}
                                    src={images[currentImageIndex].url}
                                    referrerPolicy="no-referrer"
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: images[currentImageIndex].zoom ? 1.3 : 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-full h-full object-cover"
                                    style={{ 
                                        filter: images[currentImageIndex].filter,
                                        transformOrigin: images[currentImageIndex].origin || 'center'
                                    }}
                                />
                            </AnimatePresence>
                            
                            {/* Navigation Arrows */}
                            <button 
                                onClick={prevImage}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center text-dark shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-gold/20 z-10"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button 
                                onClick={nextImage}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full flex items-center justify-center text-dark shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 border border-gold/20 z-10"
                            >
                                <ChevronRight size={24} />
                            </button>

                            {/* Image Counter */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                {images.map((_, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 shadow-sm ${
                                            currentImageIndex === idx ? 'bg-gold w-8' : 'bg-white/60 hover:bg-white'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Thumbnail Strip */}
                        <div className="grid grid-cols-3 gap-4">
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    className={`relative aspect-[3/4] md:aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 bg-cream ${
                                        currentImageIndex === idx ? 'border-maroon opacity-100 scale-[1.02]' : 'border-transparent opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    <img 
                                        src={img.url} 
                                        alt={img.alt} 
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                        style={{ 
                                            filter: img.filter,
                                            transform: img.zoom ? 'scale(1.3)' : 'none',
                                            transformOrigin: img.origin || 'center'
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-dark/5 group-hover:bg-transparent transition-colors"></div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="glass-panel rounded-2xl p-6 sm:p-10 flex flex-col justify-center">
                        <motion.div 
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="space-y-7"
                        >
                            <div className="space-y-3">
                                <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-[10px] font-bold tracking-[0.45em] uppercase text-[#D8BE86] block"
                                >
                                    {product.category || 'Exclusive'} {product.sno ? `• S.No ${product.sno}` : ''}
                                </motion.span>
                                <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-ivory leading-tight tracking-wide uppercase">
                                    {product.name}
                                </h1>
                                <p className="text-3xl font-bold tracking-wider text-[#D8BE86] font-heading">
                                    ₹ {Number(product.cost).toLocaleString('en-IN')}
                                </p>
                            </div>

                            <div className="w-20 h-[1.5px] bg-gradient-to-r from-[#D8BE86] to-transparent"></div>

                            <div className="space-y-5 text-ivory/80 font-light leading-relaxed">
                                <p className="text-sm sm:text-base font-body">
                                    {product.description || "Experience the epitome of luxury with this exquisite masterpiece. Crafted with precision and dedication, it represents centuries of tradition blended with contemporary aesthetic. Perfect for your momentous occasions."}
                                </p>
                                
                                <ul className="space-y-3 pt-3 text-xs tracking-wider font-semibold uppercase text-ivory/75">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#D8BE86]"></div>
                                        <span>100% Authentic Pure Mulberry Silk</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#D8BE86]"></div>
                                        <span>Includes Unstitched Matching Blouse Piece</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#D8BE86]"></div>
                                        <span>Antique Gold Zari Quality Assured</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="pt-4 space-y-4">
                                {product.status === 'Sold' ? (
                                    <div className="w-full py-4 px-8 rounded-xl bg-red-950/60 border border-red-400/40 text-red-200 font-bold uppercase tracking-[0.25em] text-xs text-center">
                                        Sold Out — This Piece Has Been Acquired
                                    </div>
                                ) : (
                                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                                        <button
                                            onClick={handleBuyNow}
                                            className="flex-1 py-4 px-8 bg-[#D8BE86] hover:bg-ivory text-charcoal rounded-xl font-bold uppercase tracking-[0.22em] text-xs flex items-center justify-center gap-3 transition-all duration-300 shadow-xl cursor-pointer"
                                        >
                                            <Send size={15} />
                                            <span>Buy Now</span>
                                        </button>
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="flex-1 py-4 px-8 glass-pill text-ivory hover:border-[#D8BE86] hover:text-[#D8BE86] rounded-xl font-bold uppercase tracking-[0.22em] text-xs flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer"
                                        >
                                            <ShoppingBag size={15} />
                                            <span>Add to Cart</span>
                                        </button>
                                    </div>
                                )}
                                
                                <p className="text-center text-[10px] uppercase tracking-widest font-bold text-ivory/50 pt-1">
                                    Complimentary express shipping on this order
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Luxury Delivery Details Modal */}
            <AnimatePresence>
                {isAddressModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => {
                            setIsAddressModalOpen(false);
                            setFormError('');
                        }}
                        className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/85 backdrop-blur-md p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.28, ease: 'easeOut' }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#140F0E]/88 backdrop-blur-2xl text-ivory border border-[#D8BE86]/35 rounded-2xl max-w-lg w-full shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden relative"
                        >
                            {/* Top Header */}
                            <div className="px-6 py-5 bg-gradient-to-r from-[#351018] via-[#52121D] to-[#351018] border-b border-gold/25 flex items-center justify-between">
                                <div>
                                    <span className="text-[9px] font-bold uppercase tracking-[0.35em] text-[#D8BE86] block">
                                        Sri Achari Silks Concierge
                                    </span>
                                    <h3 className="font-heading text-2xl text-ivory tracking-wide mt-0.5">
                                        Delivery Details
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsAddressModalOpen(false);
                                        setFormError('');
                                    }}
                                    className="w-9 h-9 rounded-full bg-charcoal/60 border border-gold/25 text-ivory/80 hover:text-gold flex items-center justify-center transition-colors cursor-pointer"
                                    aria-label="Close delivery modal"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <form onSubmit={handleWhatsAppSubmit} className="p-6 space-y-5">
                                {/* Selected Saree Summary Strip */}
                                <div className="flex items-center gap-4 p-3.5 rounded-xl bg-charcoal/80 border border-gold/20">
                                    <img
                                        src={imageUrls[0] || '/images/hero_saree_1773046351760.png'}
                                        alt={product.name}
                                        referrerPolicy="no-referrer"
                                        className="w-14 h-16 object-cover rounded-lg border border-gold/25 shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-bold block">
                                            {product.category || 'Heritage Silk'} {product.sno ? `• S.No ${product.sno}` : ''}
                                        </span>
                                        <p className="font-heading text-lg text-ivory truncate">{product.name}</p>
                                        <p className="text-sm font-bold text-[#D8BE86]">
                                            ₹ {Number(product.cost || 0).toLocaleString('en-IN')}
                                        </p>
                                    </div>
                                </div>

                                {formError && (
                                    <div className="px-4 py-2.5 rounded-lg bg-red-950/60 border border-red-400/40 text-red-200 text-xs">
                                        {formError}
                                    </div>
                                )}

                                {/* Inputs */}
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold flex items-center gap-2">
                                            <User size={12} />
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            value={customerName}
                                            onChange={(e) => setCustomerName(e.target.value)}
                                            placeholder="Enter your full name"
                                            className="w-full px-4 py-3 bg-charcoal/70 border border-gold/25 rounded-xl text-sm text-ivory placeholder:text-ivory/35 focus:border-gold outline-none transition-colors"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold flex items-center gap-2">
                                            <Phone size={12} />
                                            WhatsApp / Mobile Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={customerPhone}
                                            onChange={(e) => setCustomerPhone(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-4 py-3 bg-charcoal/70 border border-gold/25 rounded-xl text-sm text-ivory placeholder:text-ivory/35 focus:border-gold outline-none transition-colors"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold flex items-center gap-2">
                                            <MapPin size={12} />
                                            Delivery Address & Pincode
                                        </label>
                                        <textarea
                                            value={addressDetails}
                                            onChange={(e) => setAddressDetails(e.target.value)}
                                            placeholder="Door No, Street, Landmark, City, State, Pincode"
                                            rows="3"
                                            className="w-full px-4 py-3 bg-charcoal/70 border border-gold/25 rounded-xl text-sm text-ivory placeholder:text-ivory/35 focus:border-gold outline-none transition-colors resize-none"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmittingOrder}
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-95 disabled:opacity-60 text-white flex items-center justify-center gap-3 font-bold uppercase tracking-[0.22em] text-xs transition-all shadow-xl cursor-pointer"
                                >
                                    <Send size={15} />
                                    <span>{isSubmittingOrder ? 'Confirming Order...' : 'Confirm & Order via WhatsApp'}</span>
                                </button>

                                <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-ivory/50 pt-1">
                                    <ShieldCheck size={13} className="text-gold" />
                                    <span>Complimentary Insured Express Shipping</span>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductPage;
