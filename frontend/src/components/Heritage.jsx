import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Heritage = () => {
    return (
        <section
            className="section-padding text-ivory overflow-hidden border-t border-gold/15 relative"
            id="heritage"
            style={{
                background: 'linear-gradient(180deg, #171312 0%, #261015 50%, #171312 100%)'
            }}
        >
            <div className="lux-container relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl border border-gold/30 bg-charcoal"
                    >
                        <img
                            src="/images/heritage_weaver_1773046464555.png"
                            alt="Traditional Craftsmanship"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                        <div className="absolute inset-x-6 sm:inset-x-8 bottom-6 sm:bottom-8 bg-charcoal/85 backdrop-blur-md p-6 sm:p-8 rounded-xl border border-[#D8BE86]/35 shadow-2xl text-center">
                            <span className="text-[#D8BE86] font-bold tracking-[0.3em] font-heading text-2xl uppercase block">
                                100+ Years
                            </span>
                            <span className="text-ivory/75 text-[10px] tracking-[0.3em] font-bold uppercase mt-2 block">
                                Of Handwoven Excellence
                            </span>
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
                        <h2 className="text-4xl md:text-6xl font-heading text-ivory font-bold mb-8 tracking-wide uppercase leading-tight">
                            THE ART <br />
                            <span className="text-3xl md:text-5xl italic font-light text-[#D8BE86]">
                                OF WEAVING
                            </span>
                        </h2>

                        <p className="font-body text-base text-ivory/80 leading-relaxed mb-6 max-w-lg font-light">
                            For generations, Sri Achari Silks has honored the art of handwoven silk. Our skilled artisans carefully weave pure mulberry silk into timeless designs that celebrate tradition, craftsmanship, and elegance.
                        </p>
                        <p className="font-body text-base text-ivory/75 leading-relaxed mb-10 max-w-lg font-light">
                            Every saree reflects patience, precision, and the royal heritage of Indian weaving.
                        </p>

                        <Link
                            to="/collections"
                            className="px-7 py-4 bg-gold hover:bg-[#D8BE86] text-charcoal rounded-md font-bold text-xs uppercase tracking-[0.22em] inline-flex items-center gap-3 transition-all shadow-xl"
                        >
                            <span>Discover Our Collections</span>
                            <ArrowRight size={15} />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Heritage;
