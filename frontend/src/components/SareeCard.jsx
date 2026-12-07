import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SareeCard = ({ saree, delay = 0 }) => {
    const navigate = useNavigate();

    // Mapping Supabase field names
    const image = saree.image || saree.img || '';
    const title = saree.name || saree.title;
    const price = saree.cost || saree.price || 0;
    const categoryName = saree.category || 'Exclusive';

    // Separate Images if comma-separated
    const allImages = image ? image.split(',') : [];
    const displayImage = allImages[0] || '/images/hero_saree_1773046351760.png';

    const handleBuyNow = (e) => {
        e.stopPropagation();
        navigate(`/product/${saree.id}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay }}
            onClick={() => navigate(`/product/${saree.id}`)}
            className="group card-luxury cursor-pointer"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-cream" onClick={handleBuyNow}>
                <img 
                    src={displayImage} 
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/30 transition-colors duration-700"></div>
                
                {/* Professional Overlay Action Buttons - Always visible on mobile, hover on desktop */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 transition-opacity duration-500 opacity-100 md:opacity-0 group-hover:opacity-100">
                    <button 
                        onClick={handleBuyNow}
                        className="px-8 py-3 bg-gold text-white rounded-md flex items-center gap-3 transform transition-all duration-300 shadow-xl border border-gold/20 hover:bg-maroon hover:scale-105 w-4/5 md:w-3/4 justify-center"
                    >
                        <ShoppingBag size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Buy Now</span>
                    </button>
                </div>
            </div>

            <div className="p-8 text-center flex flex-col items-center bg-white border-t border-gold/10 transition-colors duration-500 group-hover:bg-cream/30">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-gold mb-3 block">
                    {categoryName}
                </span>
                <h3 className="text-xl md:text-2xl font-heading text-dark mb-4 group-hover:text-maroon transition-colors duration-300">
                    {title}
                </h3>
                <span className="font-body text-sm font-bold text-dark tracking-wider">
                    ₹ {price.toLocaleString('en-IN')}
                </span>
            </div>

        </motion.div>
    );
};

export default SareeCard;
