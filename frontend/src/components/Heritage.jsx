import React from 'react';
import { motion } from 'framer-motion';

const Heritage = () => {
    return (
        <section className="section-padding bg-cream overflow-hidden" id="heritage">
            <div className="lux-container relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative w-full aspect-[4/5] overflow-hidden rounded-xl shadow-lux"
                    >
                        <img 
                            src="/images/heritage_weaver_1773046464555.png" 
                            alt="Traditional Craftsmanship" 
                            className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
                        />
                        <div className="absolute inset-x-8 bottom-8 bg-white/90 backdrop-blur-md p-8 rounded-lg border border-gold/20 shadow-xl text-center">
                            <span className="text-gold font-bold tracking-[0.3em] font-heading text-2xl uppercase block">100+ Years</span>
                            <span className="text-dark/60 text-[10px] tracking-[0.3em] font-bold uppercase mt-2 block">Of Handwoven Excellence</span>
                        </div>
                    </motion.div>
 
                    {/* Content Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex flex-col items-center lg:items-start text-center lg:text-left"
                    >
                        <div className="luxury-divider lg:mx-0"></div>
                        <h2 className="text-4xl md:text-6xl font-heading text-maroon font-bold mb-8 tracking-wide uppercase leading-tight">
                            THE ART <br/><span className="text-3xl md:text-5xl italic font-light text-gold">OF WEAVING</span>
                        </h2>
                        
                        <p className="font-body text-base text-dark/70 leading-relaxed mb-8 max-w-lg">
                            For generations, Sri Achari's has honored the art of handwoven silk. Our skilled artisans carefully weave pure mulberry silk into timeless designs that celebrate tradition, craftsmanship, and elegance.
                        </p>
                        <p className="font-body text-base text-dark/70 leading-relaxed mb-12 max-w-lg">
                            Every saree reflects patience, precision, and the heritage of Indian weaving.
                        </p>
 
                        <button className="btn-premium">
                            Discover Our Story
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Heritage;
