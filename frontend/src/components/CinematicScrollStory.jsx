import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Sparkles, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const CinematicScrollStory = () => {
    const { products } = useStore();
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const onChange = (e) => setReducedMotion(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const scrollTo = (selector) => {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section
            id="home"
            className="relative min-h-[92svh] w-full overflow-hidden bg-charcoal text-ivory flex items-center"
        >
            {/* Full-Bleed Background Video */}
            {reducedMotion ? (
                <img
                    src="/images/hero_saree_1773046351760.png"
                    alt="Sri Achari Silks"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            ) : (
                <video
                    src="/videos/hero-reveal.mp4"
                    poster="/images/hero_saree_1773046351760.png"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="absolute inset-0 w-full h-full object-cover transform-gpu"
                />
            )}

            {/* Multi-Layer Luxury Editorial Scrim */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'linear-gradient(95deg, rgba(23,19,18,0.9) 0%, rgba(53,16,24,0.62) 48%, rgba(23,19,18,0.28) 100%)'
                }}
            />
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'linear-gradient(to top, rgba(23,19,18,0.85) 0%, transparent 45%, rgba(23,19,18,0.35) 100%)'
                }}
            />

            {/* Foreground Luxury Content */}
            <div className="relative z-10 lux-container w-full py-16 sm:py-24 md:py-32 flex flex-col justify-between min-h-[85svh] md:min-h-[92svh]">
                <div className="my-auto max-w-2xl space-y-5 sm:space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#D8BE86]/45 bg-charcoal/50 backdrop-blur-md">
                        <Sparkles size={13} className="text-[#D8BE86]" />
                        <span className="text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.38em] font-bold text-[#D8BE86] uppercase">
                            The Art of Timeless Silk
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold uppercase tracking-wide text-ivory leading-[0.95] drop-shadow-lg">
                        SRI ACHARI <br />
                        <span className="text-[#D8BE86] italic font-light">SILKS</span>
                    </h1>

                    <div className="w-20 h-[1.5px] bg-gradient-to-r from-[#D8BE86] to-transparent" />

                    <p className="font-body text-sm md:text-base text-ivory/85 max-w-lg leading-relaxed font-light">
                        Handwoven pure mulberry silk and authentic antique gold zari — crafted in Dharmavaram & Kanchipuram for timeless heirlooms.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                            onClick={() => scrollTo('#lookbook')}
                            className="px-7 py-4 bg-gold hover:bg-[#D8BE86] text-charcoal rounded-md font-bold text-xs uppercase tracking-[0.22em] inline-flex items-center gap-3 transition-all shadow-2xl cursor-pointer"
                        >
                            <BookOpen size={15} />
                            <span>Open Lookbook</span>
                        </button>

                        <button
                            onClick={() => scrollTo('#store')}
                            className="px-6 py-4 border border-[#D8BE86]/55 bg-charcoal/40 backdrop-blur-sm text-ivory hover:border-[#D8BE86] hover:text-[#D8BE86] rounded-md font-bold text-xs uppercase tracking-[0.22em] inline-flex items-center gap-3 transition-all cursor-pointer"
                        >
                            <span>Explore Boutique</span>
                            <ArrowRight size={15} />
                        </button>
                    </div>
                </div>

                {/* Bottom Heritage Bar */}
                <div className="pt-8 border-t border-[#D8BE86]/20 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.3em] text-ivory/70 font-semibold">
                    <div className="flex items-center gap-6">
                        <span>Pure Mulberry Silk</span>
                        <span className="text-[#D8BE86]">•</span>
                        <span>Antique Gold Zari</span>
                        {products.length > 0 && (
                            <>
                                <span className="text-[#D8BE86] hidden sm:inline">•</span>
                                <span className="hidden sm:inline text-[#D8BE86]">
                                    {products.length} Live Pieces
                                </span>
                            </>
                        )}
                    </div>

                    <button
                        onClick={() => scrollTo('#lookbook')}
                        className="inline-flex items-center gap-2 text-[#D8BE86] hover:text-ivory transition-colors cursor-pointer"
                    >
                        <span>Scroll to Explore</span>
                        <ChevronDown size={14} className="animate-bounce" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CinematicScrollStory;
