import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SareeCard = ({ saree, delay = 0 }) => {
    const navigate = useNavigate();

    const image = saree.image || saree.img || '';
    const title = saree.name || saree.title;
    const price = saree.cost || saree.price || 0;
    const categoryName = saree.category || 'Exclusive';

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
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay }}
            onClick={() => navigate(`/product/${saree.id}`)}
            className="group glass-card rounded-2xl overflow-hidden hover:border-[#D8BE86] transition-all duration-300 cursor-pointer"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-charcoal" onClick={handleBuyNow}>
                <img
                    src={displayImage}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/45 transition-colors duration-500" />

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 transition-opacity duration-500 opacity-100 md:opacity-0 group-hover:opacity-100">
                    <button
                        onClick={handleBuyNow}
                        className="px-7 py-3 bg-[#D8BE86] text-charcoal rounded-lg flex items-center gap-2.5 transform transition-all duration-300 shadow-xl hover:bg-ivory hover:scale-105 cursor-pointer"
                    >
                        <ShoppingBag size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">View & Order</span>
                    </button>
                </div>
            </div>

            <div className="p-6 text-center flex flex-col items-center border-t border-[#D8BE86]/15">
                <span className="text-[9px] font-extrabold tracking-[0.3em] uppercase text-[#D8BE86] mb-2 block">
                    {categoryName}
                </span>
                <h3 className="text-xl font-heading text-ivory mb-2 group-hover:text-[#D8BE86] transition-colors duration-300 line-clamp-1">
                    {title}
                </h3>
                <span className="font-body text-sm font-bold text-ivory/90 tracking-wider">
                    ₹ {Number(price).toLocaleString('en-IN')}
                </span>
            </div>
        </motion.div>
    );
};

export default SareeCard;
