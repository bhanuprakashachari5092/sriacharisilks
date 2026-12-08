import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { productCategories } from '../data/products';

const CollectionsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="pt-20 pb-28 min-h-screen bg-[#120E0D] text-ivory relative overflow-hidden">
            {/* Ambient Royal Maroon & Gold Glow */}
            <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 20% 15%, rgba(82, 18, 29, 0.6), transparent 50%), radial-gradient(circle at 80% 75%, rgba(176, 138, 69, 0.16), transparent 50%)'
                }}
            />

            <div className="lux-container relative z-10">
                {/* Header Section */}
                <div className="text-center mb-20 animate-luxury-fade">
                    <span className="text-[10px] sm:text-xs font-bold tracking-[0.45em] uppercase text-[#D8BE86] mb-5 block">
                        Our Heritage Archive
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading text-ivory font-bold uppercase mb-6 tracking-wide">
                        The <span className="italic font-light text-[#D8BE86]">Collections</span>
                    </h1>
                    <div className="luxury-divider"></div>
                    <p className="font-body text-ivory/75 max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-light">
                        Discover our masterfully curated selection of luxurious handwoven silk sarees, crafted through generations of weaving traditions.
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {productCategories.map((category, idx) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -8 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.7, delay: idx * 0.08 }}
                        >
                            <div
                                onClick={() => navigate(`/collections/${category.id}`)}
                                className="group block relative overflow-hidden rounded-2xl aspect-[4/5] glass-card hover:border-[#D8BE86] transition-all duration-500 cursor-pointer"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

                                <div className="absolute inset-0 p-8 flex flex-col justify-end text-center items-center">
                                    <h2 className="text-3xl font-heading text-ivory mb-3 group-hover:text-[#D8BE86] transition-colors duration-500">
                                        {category.name}
                                    </h2>
                                    <p className="text-ivory/80 text-xs sm:text-sm font-light mb-6 opacity-90 md:opacity-0 md:translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                        {category.description}
                                    </p>

                                    <span className="glass-pill px-6 py-2.5 text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#D8BE86] font-bold transition-all duration-300 group-hover:bg-[#D8BE86] group-hover:text-charcoal rounded-full inline-block">
                                        Explore
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CollectionsPage;
