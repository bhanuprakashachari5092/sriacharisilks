import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore, getProductImages } from '../context/StoreContext';

const LOOKBOOK_SPREADS = [
    {
        id: 'royal-maroon-kanchipuram',
        pageNumber: '01',
        title: 'Royal Maroon Kanchipuram',
        subtitle: 'Temple Border & Pure Mulberry Silk',
        matchTerms: ['kanchipuram', 'maroon', 'crimson'],
        fallbackImage: '/images/lookbook/royal-maroon-kanchipuram.png',
        detailImage: '/images/kanchipuram_silk_saree_1773036632834.png',
        borderNote: 'Hand-loomed korvai temple border in antique gold zari.',
        palluNote: 'Richly brocaded peacock & rudraksha pallu.',
        blousePairing: 'Unstitched royal maroon silk with antique gold zari sleeve border.',
        accessoriesNote: 'Temple kemp choker, antique gold jhumkas & silk potli.',
        accentHex: '#52121D'
    },
    {
        id: 'emerald-green-silk',
        pageNumber: '02',
        title: 'Emerald Green Silk Collection',
        subtitle: 'Regal Jewel-Toned Weaves',
        matchTerms: ['emerald', 'green', 'uppada'],
        fallbackImage: '/images/lookbook/emerald-green-silk.png',
        detailImage: '/images/festive_silk_saree_1773036663069.png',
        borderNote: 'Delicate floral vine zari edging with contrast maroon selvedge.',
        palluNote: 'Luminous tissue-zari pallu with geometric diamond motifs.',
        blousePairing: 'Emerald silk or contrast antique gold brocade elbow-sleeve blouse.',
        accessoriesNote: 'Jadau polki studs & layered pearl-gold haram.',
        accentHex: '#193B2D'
    },
    {
        id: 'royal-blue-bridal',
        pageNumber: '03',
        title: 'Royal Blue Bridal Collection',
        subtitle: 'Muhurtham & Reception Heirlooms',
        matchTerms: ['blue', 'bridal', 'royal'],
        fallbackImage: '/images/lookbook/royal-blue-bridal.png',
        detailImage: '/images/bridal_silk_saree_1773036618057.png',
        borderNote: 'Broad bridal zari border with intricate yali & lotus motifs.',
        palluNote: 'Grand wedding pallu woven over 40+ artisan loom hours.',
        blousePairing: 'Deep midnight-blue or crimson bridal maggam-ready blouse.',
        accessoriesNote: 'Kundan matha patti, temple oddiyanam & gold bangles.',
        accentHex: '#182A46'
    },
    {
        id: 'traditional-zari',
        pageNumber: '04',
        title: 'Traditional Zari Collection',
        subtitle: 'Dharmavaram & Banarasi Heritage',
        matchTerms: ['zari', 'banarasi', 'traditional', 'gold'],
        fallbackImage: '/images/lookbook/traditional-zari.png',
        detailImage: '/images/hero_saree_1773046351760.png',
        borderNote: 'Classic dual-tone antique zari border with fine checks.',
        palluNote: 'Heirloom meenakari & kadwa zari pallu detailing.',
        blousePairing: 'Pure silk blouse with classic boat neck & zari cuff.',
        accessoriesNote: 'Antique gold kasu mala & handcrafted brass hairpins.',
        accentHex: '#351018'
    },
    {
        id: 'designer-silk',
        pageNumber: '05',
        title: 'Designer Silk Collection',
        subtitle: 'Contemporary Drape & Modern Luxury',
        matchTerms: ['designer', 'soft silk', 'soft-silk'],
        fallbackImage: '/images/lookbook/designer-silk.png',
        detailImage: '/images/featured_collections_1773037339899.png',
        borderNote: 'Fluid scalloped zari border engineered for effortless pleats.',
        palluNote: 'Minimalist metallic-sheen pallu with subtle tassel finish.',
        blousePairing: 'Structured contemporary sweetheart or high-collar silk blouse.',
        accessoriesNote: 'Sculptural gold cuff & minimalist drop earrings.',
        accentHex: '#2C1B1E'
    }
];

const MagazineLookbook = () => {
    const navigate = useNavigate();
    const { products } = useStore();
    const [currentPage, setCurrentPage] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    // Build spreads dynamically from real-time Google Sheets products when available
    const spreadsWithProducts = useMemo(() => {
        if (products && products.length > 0) {
            return products.map((product, idx) => {
                const imgs = getProductImages(product);
                const template = LOOKBOOK_SPREADS[idx % LOOKBOOK_SPREADS.length];
                const mainPhoto = imgs[0] || template.fallbackImage;
                const detailPhoto = imgs[1] || imgs[0] || template.detailImage;

                return {
                    id: `live-${product.id || idx}`,
                    pageNumber: String(idx + 1).padStart(2, '0'),
                    title: product.name || template.title,
                    subtitle: `${product.category || 'Pure Silk'}${product.sno ? ` • S.No ${product.sno}` : ''}`,
                    primaryProduct: product,
                    secondaryProduct: null,
                    mainPhoto,
                    detailPhoto,
                    borderNote: product.description || template.borderNote,
                    palluNote: template.palluNote,
                    blousePairing: template.blousePairing,
                    accessoriesNote: template.accessoriesNote
                };
            });
        }

        return LOOKBOOK_SPREADS.map((spread) => ({
            ...spread,
            primaryProduct: null,
            secondaryProduct: null,
            mainPhoto: spread.fallbackImage,
            detailPhoto: spread.detailImage
        }));
    }, [products]);

    const safePage = Math.min(currentPage, Math.max(0, spreadsWithProducts.length - 1));

    useEffect(() => {
        if (currentPage !== safePage) {
            setCurrentPage(safePage);
        }
    }, [currentPage, safePage]);

    useEffect(() => {
        if (!isAutoPlaying || isHovered || spreadsWithProducts.length <= 1) return;
        const timer = setInterval(() => {
            setDirection(1);
            setCurrentPage((prev) => (prev + 1) % spreadsWithProducts.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [isAutoPlaying, isHovered, spreadsWithProducts.length]);

    const goNext = () => {
        setDirection(1);
        setCurrentPage((prev) => (prev + 1) % spreadsWithProducts.length);
    };

    const goPrev = () => {
        setDirection(-1);
        setCurrentPage((prev) => (prev - 1 + spreadsWithProducts.length) % spreadsWithProducts.length);
    };

    const spread = spreadsWithProducts[safePage];

    const pageFlipVariants = {
        enter: (dir) => ({
            rotateY: dir > 0 ? 55 : -55,
            opacity: 0,
            scale: 0.96
        }),
        center: {
            rotateY: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
        },
        exit: (dir) => ({
            rotateY: dir > 0 ? -55 : 55,
            opacity: 0,
            scale: 0.96,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        })
    };

    return (
        <section
            id="lookbook"
            className="relative py-24 md:py-32 overflow-hidden text-ivory"
            style={{
                backgroundColor: '#171312',
                backgroundImage: `
                    radial-gradient(ellipse at 50% 35%, rgba(176, 138, 69, 0.14), transparent 65%),
                    linear-gradient(125deg, rgba(255,255,255,0.025) 0%, transparent 40%, rgba(176,138,69,0.03) 70%, transparent 100%)
                `
            }}
        >
            {/* Subtle marble table veining overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(112deg, transparent, transparent 90px, rgba(246, 240, 231, 0.04) 91px, transparent 93px)'
                }}
            />

            <div className="lux-container relative z-10">
                {/* Editorial Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
                    <div>
                        <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.45em] font-bold uppercase text-gold mb-3">
                            <Sparkles size={12} />
                            Editorial Lookbook • Top-Down Flat Lay
                        </span>
                        <h2 className="text-4xl md:text-6xl font-heading text-ivory font-bold uppercase tracking-wide">
                            The Silk <span className="italic font-light text-gold">Chronicle</span>
                        </h2>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={goPrev}
                            className="w-11 h-11 rounded-full border border-gold/35 flex items-center justify-center text-ivory hover:bg-gold hover:text-charcoal transition-all cursor-pointer"
                            aria-label="Previous lookbook page"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => setIsAutoPlaying((v) => !v)}
                            className="px-4 h-11 rounded-full border border-gold/35 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-charcoal transition-all cursor-pointer"
                        >
                            {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
                            <span>{isAutoPlaying ? 'Pause' : 'Resume'}</span>
                        </button>
                        <button
                            onClick={goNext}
                            className="w-11 h-11 rounded-full border border-gold/35 flex items-center justify-center text-ivory hover:bg-gold hover:text-charcoal transition-all cursor-pointer"
                            aria-label="Next lookbook page"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Open Magazine on Marble Table */}
                <div
                    className="relative mx-auto max-w-6xl"
                    style={{ perspective: '2000px' }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Table shadow under the open book */}
                    <div className="absolute -inset-4 bg-black/70 blur-2xl rounded-3xl pointer-events-none" />

                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={spread.id}
                            custom={direction}
                            variants={pageFlipVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            style={{ transformStyle: 'preserve-3d' }}
                            className="relative grid grid-cols-1 md:grid-cols-2 bg-ivory text-charcoal rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.75)] border border-gold/30"
                        >
                            {/* Center Book Spine Shadow (Desktop) */}
                            <div className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/15 via-black/30 to-black/15 pointer-events-none z-20" />

                            {/* LEFT PAGE: Full Saree Editorial Photography */}
                            <div className="relative p-5 sm:p-8 md:p-10 flex flex-col justify-between bg-[#F6F0E7] border-b md:border-b-0 md:border-r border-charcoal/10">
                                <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] uppercase font-bold text-maroon/70 mb-4">
                                    <span className="truncate">Sri Achari Silks • Issue {spread.pageNumber}</span>
                                    <span className="truncate text-right">{spread.subtitle}</span>
                                </div>

                                <div
                                    onClick={() => {
                                        if (spread.primaryProduct?.id) {
                                            navigate(`/product/${spread.primaryProduct.id}`);
                                        }
                                    }}
                                    className={`relative aspect-[4/5] md:aspect-[3/4] rounded-xl overflow-hidden shadow-lg border border-gold/30 group ${
                                        spread.primaryProduct ? 'cursor-pointer' : ''
                                    }`}
                                >
                                    <img
                                        src={spread.mainPhoto}
                                        alt={spread.primaryProduct?.name || spread.title}
                                        loading="lazy"
                                        decoding="async"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-5 inset-x-5 flex items-end justify-between text-ivory">
                                        <div>
                                            <span className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold block">
                                                {spread.primaryProduct ? spread.primaryProduct.category : 'Editorial Archive'}
                                            </span>
                                            <h3 className="font-heading text-2xl sm:text-3xl text-ivory mt-1">
                                                {spread.primaryProduct ? spread.primaryProduct.name : spread.title}
                                            </h3>
                                            {spread.primaryProduct?.cost && (
                                                <p className="text-xs font-bold text-gold mt-1 tracking-wider">
                                                    ₹ {Number(spread.primaryProduct.cost).toLocaleString('en-IN')}
                                                </p>
                                            )}
                                        </div>
                                        {spread.primaryProduct && (
                                            <span className="w-10 h-10 rounded-full bg-gold text-charcoal flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                                <ArrowUpRight size={18} />
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT PAGE: Border/Pallu Close-Up + Matching Blouse & Accessories */}
                            <div className="relative p-5 sm:p-8 md:p-10 flex flex-col justify-between bg-[#EFE6D8]">
                                <div>
                                    <div className="flex items-center justify-between text-[10px] tracking-[0.35em] uppercase font-bold text-maroon/70 mb-4">
                                        <span>Craft & Pairing Notes</span>
                                        <span>Page {spread.pageNumber} / {String(spreadsWithProducts.length).padStart(2, '0')}</span>
                                    </div>

                                    <h3 className="font-heading text-3xl sm:text-4xl text-maroon font-bold uppercase tracking-wide mb-2">
                                        {spread.title}
                                    </h3>
                                    <div className="w-16 h-[1.5px] bg-gold mb-6" />

                                    {/* Close-up Border & Pallu Detail Inset */}
                                    <div className="grid grid-cols-5 gap-4 items-center mb-6 bg-ivory/80 p-3.5 rounded-xl border border-gold/25">
                                        <div
                                            onClick={() => {
                                                if (spread.secondaryProduct?.id) {
                                                    navigate(`/product/${spread.secondaryProduct.id}`);
                                                } else if (spread.primaryProduct?.id) {
                                                    navigate(`/product/${spread.primaryProduct.id}`);
                                                }
                                            }}
                                            className="col-span-2 aspect-square rounded-lg overflow-hidden border border-gold/30 cursor-pointer group"
                                        >
                                            <img
                                                src={spread.detailPhoto}
                                                alt="Border and pallu close-up"
                                                loading="lazy"
                                                decoding="async"
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-700"
                                            />
                                        </div>
                                        <div className="col-span-3 space-y-2 text-xs text-charcoal/85">
                                            <div>
                                                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-maroon block">
                                                    Zari Border
                                                </span>
                                                <p className="leading-snug text-charcoal/80">{spread.borderNote}</p>
                                            </div>
                                            <div>
                                                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-maroon block">
                                                    Pallu Detail
                                                </span>
                                                <p className="leading-snug text-charcoal/80">{spread.palluNote}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Matching Blouse & Accessories */}
                                    <div className="space-y-3 text-xs border-t border-charcoal/10 pt-4">
                                        <div>
                                            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gold block">
                                                Matching Blouse
                                            </span>
                                            <p className="text-charcoal/80 mt-0.5">{spread.blousePairing}</p>
                                        </div>
                                        <div>
                                            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gold block">
                                                Styled Accessories
                                            </span>
                                            <p className="text-charcoal/80 mt-0.5">{spread.accessoriesNote}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Spread Action */}
                                <div className="mt-8 pt-4 border-t border-charcoal/10 flex flex-wrap items-center justify-between gap-4">
                                    {spread.primaryProduct ? (
                                        <button
                                            onClick={() => navigate(`/product/${spread.primaryProduct.id}`)}
                                            className="px-6 py-3 bg-maroon hover:bg-burgundy text-ivory text-[10px] font-bold uppercase tracking-[0.25em] rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                                        >
                                            <span>View Saree</span>
                                            <ArrowUpRight size={14} />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' })}
                                            className="px-6 py-3 bg-maroon hover:bg-burgundy text-ivory text-[10px] font-bold uppercase tracking-[0.25em] rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                                        >
                                            <span>Browse Store</span>
                                            <ArrowUpRight size={14} />
                                        </button>
                                    )}

                                    <div className="flex items-center gap-2">
                                        {spreadsWithProducts.map((s, idx) => (
                                            <button
                                                key={s.id}
                                                onClick={() => {
                                                    setDirection(idx > currentPage ? 1 : -1);
                                                    setCurrentPage(idx);
                                                }}
                                                aria-label={`Go to ${s.title}`}
                                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                    idx === currentPage ? 'w-7 bg-maroon' : 'w-2 bg-charcoal/25 hover:bg-gold'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default MagazineLookbook;
