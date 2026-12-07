import React from 'react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section
            className="relative min-h-[94svh] flex items-center justify-center bg-luxury-gradient overflow-hidden py-20"
            id="home"
        >
            {/* Subtle Ambient Silk & Radial Gold Lighting */}
            <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                    backgroundImage: `radial-gradient(circle at 72% 38%, rgba(176, 138, 69, 0.32), transparent 52%), radial-gradient(circle at 20% 78%, rgba(82, 18, 29, 0.7), transparent 60%)`
                }}
            />

            <div className="lux-container w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Left Editorial Copy */}
                <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/40 bg-charcoal/40 backdrop-blur-sm mb-8"
                    >
                        <Sparkles size={13} className="text-gold" />
                        <span className="text-[10px] tracking-[0.4em] font-body font-bold text-gold uppercase">
                            The Art of Timeless Silk
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
                        className="hero-heading font-heading text-ivory font-bold uppercase tracking-wider leading-[0.95] mb-6"
                    >
                        SRI ACHARI <span className="text-gold italic font-light">SILKS</span>
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
                        className="text-xl md:text-3xl font-heading text-ivory/90 italic mb-6 tracking-[0.14em] font-medium"
                    >
                        Heirlooms of Pure Elegance
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.35, ease: 'easeOut' }}
                        className="font-body text-sm md:text-base text-ivory/75 max-w-xl leading-relaxed mb-10 font-light"
                    >
                        Handwoven pure mulberry silk and authentic antique gold zari. Experience our editorial magazine lookbook, dark luxury boutique, and interactive 3D drape studio.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, delay: 0.45, ease: 'easeOut' }}
                        className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
                    >
                        <button
                            onClick={() => scrollToSection('lookbook')}
                            className="px-7 py-4 bg-gold text-charcoal rounded-md font-bold text-xs uppercase tracking-[0.22em] hover:bg-ivory transition-all duration-300 inline-flex items-center gap-3 shadow-xl cursor-pointer"
                        >
                            <BookOpen size={15} />
                            <span>Open Lookbook</span>
                        </button>

                        <button
                            onClick={() => scrollToSection('store')}
                            className="px-7 py-4 border border-gold/50 text-ivory rounded-md font-bold text-xs uppercase tracking-[0.22em] hover:bg-gold/15 hover:border-gold transition-all duration-300 inline-flex items-center gap-3 group cursor-pointer"
                        >
                            <span>Explore Boutique</span>
                            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </button>

                        <Link
                            to="/collections"
                            className="px-5 py-4 text-gold/90 hover:text-ivory text-[11px] font-bold uppercase tracking-[0.25em] transition-colors"
                        >
                            All Weaves →
                        </Link>
                    </motion.div>
                </div>

                {/* Right Editorial Framed Showcase */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                    className="lg:col-span-5 flex justify-center"
                >
                    <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-gold/30 shadow-2xl bg-charcoal">
                        <img
                            src="/images/hero_saree_1773046351760.png"
                            alt="Sri Achari Silks Heritage Kanchipuram Saree"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-6 inset-x-6 flex items-end justify-between border-t border-gold/25 pt-4">
                            <div>
                                <span className="text-[9px] tracking-[0.35em] uppercase text-gold font-bold block">
                                    Dharmavaram & Kanchipuram
                                </span>
                                <p className="font-heading text-xl text-ivory mt-1">
                                    Pure Zari Craftsmanship
                                </p>
                            </div>
                            <span className="text-[10px] tracking-[0.25em] uppercase text-ivory/70 font-semibold">
                                100+ Yrs
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
