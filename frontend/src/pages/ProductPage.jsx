import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCollectionById, addBooking } from '../lib/sheetsApi';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBag, ChevronLeft, ChevronRight, Check, X, MapPin, Send } from 'lucide-react';

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isAdded, setIsAdded] = useState(false);
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [addressDetails, setAddressDetails] = useState('');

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

    if (loading) {
        return (
            <div className="min-h-screen bg-cream pt-32 pb-24 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-cream pt-32 pb-24 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl font-heading text-dark mb-4">Product Not Found</h2>
                <button onClick={() => navigate('/collections')} className="text-maroon underline font-bold uppercase text-xs tracking-widest">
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
        setIsAdded(true);
        setTimeout(() => {
            setIsAddressModalOpen(true);
        }, 1500);
    };

    const handleWhatsAppSubmit = async () => {
        if (!customerName.trim() || !customerPhone.trim() || !addressDetails.trim()) {
            alert("Please enter your name, phone number, and complete delivery address.");
            return;
        }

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
        }

        const rawMessage = `*Hello Sri Achari Silks*,\n\nI want to order this beautiful saree:\n\n*Customer:* ${customerName.trim()}\n*Phone:* ${customerPhone.trim()}\n*Product Name:* ${product.name}\n*S.No:* ${product.sno}\n*Price:* ₹${Number(product.cost).toLocaleString('en-IN')}\n*Image Link:* ${firstImage}\n\n*My Delivery Address & Pincode:*\n${addressDetails}`;
        
        const phoneNumber = "918985541157"; 
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(rawMessage)}`;
        
        window.open(url, '_blank');
        setIsAddressModalOpen(false);
        setCustomerName('');
        setCustomerPhone('');
        setAddressDetails('');
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="lux-container max-w-7xl mx-auto">
                <button 
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-dark/70 hover:text-maroon transition-colors text-xs font-bold uppercase tracking-[0.2em] mb-12 group"
                >
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                    Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Image Slider Gallery */}
                    <div className="space-y-6">
                        <div className="relative aspect-[3/4] bg-cream rounded-2xl overflow-hidden group shadow-lux border border-gold/10">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentImageIndex}
                                    src={images[currentImageIndex].url}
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
                    <div className="flex flex-col justify-center py-10 lg:py-0">
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-8"
                        >
                            <div className="space-y-4">
                                <motion.span 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-[10px] font-bold tracking-[0.5em] uppercase text-gold"
                                >
                                    {product.category || 'Exclusive'}
                                </motion.span>
                                <h1 className="text-4xl md:text-6xl font-heading font-bold text-maroon leading-tight tracking-wide uppercase">
                                    {product.name}
                                </h1>
                                <p className="text-3xl font-light tracking-widest text-dark/80 font-heading">
                                    ₹ {Number(product.cost).toLocaleString('en-IN')}
                                </p>
                            </div>

                            <div className="luxury-divider lg:mx-0"></div>

                            <div className="space-y-6 text-dark/70 font-light leading-relaxed">
                                <p className="text-base text-justify font-body">
                                    {product.description || "Experience the epitome of luxury with this exquisite masterpiece. Crafted with precision and dedication, it represents centuries of tradition blended with contemporary aesthetic. Perfect for your momentous occasions."}
                                </p>
                                
                                <ul className="space-y-3 pt-4 text-[13px] tracking-wide font-bold uppercase text-dark/60 opacity-90">
                                    <li className="flex items-center gap-4">
                                        <div className="w-1 h-1 rounded-full bg-gold"></div>
                                        <span>100% Authentic Material</span>
                                    </li>
                                    <li className="flex items-center gap-4">
                                        <div className="w-1 h-1 rounded-full bg-gold"></div>
                                        <span>Includes Unstitched Blouse Piece</span>
                                    </li>
                                    <li className="flex items-center gap-4">
                                        <div className="w-1 h-1 rounded-full bg-gold"></div>
                                        <span>Premium Quality Assured</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="pt-10 space-y-4">
                                <div className="flex justify-center w-full mt-6">
                                    {isAdded ? (
                                        <div className="relative flex justify-center items-center outline-none -my-6">
                                            <div className="w-[220px] h-[220px] transition-transform duration-500 scale-110 mix-blend-multiply" style={{ pointerEvents: 'none' }}>
                                                <dotlottie-wc 
                                                    src="https://lottie.host/b8b6ce6c-134c-4866-bff0-3caae77e4f26/WMzRIReE1c.lottie" 
                                                    autoplay 
                                                    loop
                                                    background="transparent"
                                                    style={{ width: '100%', height: '100%', backgroundColor: 'transparent', pointerEvents: 'none' }}
                                                ></dotlottie-wc>
                                            </div>
                                        </div>
                                    ) : (
                                        <button 
                                            onClick={handleBuyNow}
                                            className="relative flex justify-center items-center group outline-none -my-6"
                                        >
                                            <div className="w-[220px] h-[220px] transition-transform duration-500 group-hover:scale-110 mix-blend-multiply" style={{ pointerEvents: 'none' }}>
                                                <dotlottie-wc 
                                                    src="https://lottie.host/873767ac-4a47-4bde-8010-9217da1ae115/oLljHHlrXn.lottie" 
                                                    autoplay 
                                                    loop
                                                    background="transparent"
                                                    style={{ width: '100%', height: '100%', backgroundColor: 'transparent', pointerEvents: 'none' }}
                                                ></dotlottie-wc>
                                            </div>
                                            <span className="absolute z-10 text-white font-bold tracking-[0.4em] uppercase text-xs drop-shadow-md group-hover:text-gold transition-colors">
                                                Buy Now
                                            </span>
                                        </button>
                                    )}
                                </div>
                                
                                <p className="text-center text-[9px] uppercase tracking-widest font-bold text-dark/40 pt-2">
                                    Complimentary express shipping on this order
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Address WhatsApp Modal */}
            <AnimatePresence>
                {isAddressModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/60 backdrop-blur-sm p-4">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
                        >
                            <button 
                                onClick={() => setIsAddressModalOpen(false)}
                                className="absolute top-4 right-4 p-2 text-dark/40 hover:text-dark hover:bg-cream rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                            
                            <div className="text-center mb-6">
                                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 text-gold">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="font-heading text-2xl text-dark mb-2">Delivery Details</h3>
                                <p className="text-xs text-dark/60 font-medium leading-relaxed">
                                    Enter your full address with pincode to place this order directly via WhatsApp.
                                </p>
                            </div>

                            <div className="space-y-3 mb-6">
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                    placeholder="Your Full Name"
                                    className="w-full p-3.5 bg-cream/50 border border-gold/20 rounded-xl focus:border-maroon outline-none transition-all text-sm"
                                />
                                <input
                                    type="tel"
                                    value={customerPhone}
                                    onChange={(e) => setCustomerPhone(e.target.value)}
                                    placeholder="WhatsApp / Mobile Number"
                                    className="w-full p-3.5 bg-cream/50 border border-gold/20 rounded-xl focus:border-maroon outline-none transition-all text-sm"
                                />
                                <textarea 
                                    value={addressDetails}
                                    onChange={(e) => setAddressDetails(e.target.value)}
                                    placeholder="E.g. Door No, Street, Landmark, City, State, Pincode"
                                    rows="3"
                                    className="w-full p-3.5 bg-cream/50 border border-gold/20 rounded-xl focus:border-maroon outline-none transition-all text-sm resize-none"
                                ></textarea>
                            </div>

                            <button 
                                onClick={handleWhatsAppSubmit}
                                className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-[11px] transition-all duration-300 shadow-xl shadow-[#25D366]/20"
                            >
                                <Send size={16} />
                                Order via WhatsApp
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductPage;
