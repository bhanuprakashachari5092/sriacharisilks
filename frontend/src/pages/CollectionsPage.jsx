import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { productCategories } from '../data/products';

const CollectionsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="pt-32 pb-24 min-h-screen bg-cream">
            <div className="lux-container">
                {/* Header Section */}
                <div className="text-center mb-24 animate-luxury-fade">
                    <span className="text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase text-gold mb-6 block">
                        Our Heritage
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading text-maroon font-bold uppercase mb-8 tracking-wide">
                        The Collections
                    </h1>
                    <div className="luxury-divider"></div>
                    <p className="font-body text-dark/70 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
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
                            whileHover={{ y: -10 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                        >
                            <div 
                                onClick={() => navigate(`/collections/${category.id}`)}
                                className="group block relative overflow-hidden rounded-xl aspect-[4/5] bg-dark shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gold/10"
                            >
                                <img 
                                    src={category.image} 
                                    alt={category.name} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                />

                                {/* Gradient overlay for text readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
                                
                                {/* Content */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end text-center items-center">
                                    <h2 className="text-3xl font-heading text-white mb-3 group-hover:text-gold transition-colors duration-500">
                                        {category.name}
                                    </h2>
                                    <p className="text-white/80 text-sm font-light mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                        {category.description}
                                    </p>
                                    
                                    <div className="mt-4">
                                        <span className="px-6 py-2.5 border border-gold text-[10px] md:text-xs uppercase tracking-[0.3em] text-white font-bold transition-all duration-300 group-hover:bg-gold group-hover:text-dark rounded-full shadow-md group-hover:shadow-gold/50 inline-block">
                                            Explore
                                        </span>
                                    </div>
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
