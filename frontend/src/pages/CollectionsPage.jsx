import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { productCategories } from '../data/products';
import { useStore } from '../context/StoreContext';
import { applySeo } from '../lib/seo';
import SareeCard from '../components/SareeCard';

const CollectionsPage = () => {
    const navigate = useNavigate();
    const { products, loadingProducts } = useStore();
    const [selectedWeave, setSelectedWeave] = useState('All');
    const [sortBy, setSortBy] = useState('newest');

    useEffect(() => {
        applySeo({
            title: 'Collections — SRI ACHARI SILKS | Pure Mulberry Silk Sarees',
            description:
                'Browse curated Kanchipuram, Banarasi, Uppada, Designer, Soft Silk, and Bridal pure silk saree collections from Sri Achari Silks.',
            path: '/collections',
            jsonLd: [
                {
                    '@context': 'https://schema.org',
                    '@type': 'CollectionPage',
                    name: 'Sri Achari Silks Collections',
                    url: 'https://www.sriacharisilks.live/collections'
                },
                {
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sriacharisilks.live/' },
                        { '@type': 'ListItem', position: 2, name: 'Collections', item: 'https://www.sriacharisilks.live/collections' }
                    ]
                }
            ]
        });
    }, []);

    const weaveStats = useMemo(() => {
        const stats = {};
        productCategories.forEach((cat) => {
            const matching = products.filter(
                (p) => (p.category || '').toLowerCase() === cat.name.toLowerCase()
            );
            const minPrice = matching.reduce(
                (min, p) => Math.min(min, Number(p.cost || 0)),
                matching.length > 0 ? Infinity : 0
            );
            stats[cat.id] = {
                count: matching.length,
                minPrice: minPrice === Infinity ? 0 : minPrice
            };
        });
        return stats;
    }, [products]);

    const filteredSarees = useMemo(() => {
        let list = [...products];
        if (selectedWeave !== 'All') {
            list = list.filter((p) => {
                const hay = `${p.category || ''} ${p.name || ''} ${p.description || ''}`.toLowerCase();
                return hay.includes(selectedWeave.toLowerCase());
            });
        }
        if (sortBy === 'price-asc') {
            list.sort((a, b) => Number(a.cost || 0) - Number(b.cost || 0));
        } else if (sortBy === 'price-desc') {
            list.sort((a, b) => Number(b.cost || 0) - Number(a.cost || 0));
        }
        return list;
    }, [products, selectedWeave, sortBy]);

    return (
        <div className="pt-16 pb-28 min-h-screen bg-[#120E0D] text-ivory relative overflow-hidden">
            {/* Ambient Royal Maroon & Gold Glow */}
            <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 20% 12%, rgba(82, 18, 29, 0.65), transparent 48%), radial-gradient(circle at 82% 65%, rgba(176, 138, 69, 0.16), transparent 50%)'
                }}
            />

            <div className="lux-container relative z-10 space-y-20">
                {/* Editorial Header */}
                <div className="text-center max-w-3xl mx-auto animate-luxury-fade space-y-5">
                    <div className="glass-pill px-4 py-1.5 rounded-full inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.4em] uppercase text-[#D8BE86]">
                        <Sparkles size={12} />
                        <span>Heritage Silk Archive • {products.length} Live Pieces</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading text-ivory font-bold uppercase tracking-wide leading-none">
                        The <span className="italic font-light text-[#D8BE86]">Collections</span>
                    </h1>
                    <div className="luxury-divider" />
                    <p className="font-body text-ivory/75 leading-relaxed text-sm md:text-base font-light">
                        Explore our masterfully curated pure silk weaves from Dharmavaram, Kanchipuram, and Banaras — each piece verified for authentic mulberry silk and antique gold zari.
                    </p>
                </div>

                {/* Weave Categories Showcase */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {productCategories.map((category, idx) => {
                        const stat = weaveStats[category.id] || { count: 0, minPrice: 0 };
                        return (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={{ y: -6 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.6, delay: idx * 0.06 }}
                                onClick={() => navigate(`/collections/${category.id}`)}
                                className="group relative overflow-hidden rounded-2xl aspect-[4/5] glass-card hover:border-[#D8BE86] transition-all duration-500 cursor-pointer"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />

                                {/* Top Live Count Pill */}
                                <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                                    <span className="glass-pill px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.25em] text-[#D8BE86]">
                                        {stat.count > 0 ? `${stat.count} ${stat.count === 1 ? 'Saree' : 'Sarees'}` : 'Heritage Weave'}
                                    </span>
                                    {stat.minPrice > 0 && (
                                        <span className="glass-pill px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-ivory/90">
                                            From ₹{stat.minPrice.toLocaleString('en-IN')}
                                        </span>
                                    )}
                                </div>

                                {/* Bottom Editorial Overlay */}
                                <div className="absolute inset-x-0 bottom-0 p-7 flex flex-col justify-end">
                                    <h2 className="text-3xl font-heading text-ivory mb-2 group-hover:text-[#D8BE86] transition-colors">
                                        {category.name}
                                    </h2>
                                    <p className="text-ivory/75 text-xs sm:text-sm font-light mb-5 line-clamp-2">
                                        {category.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-3 border-t border-[#D8BE86]/20">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#D8BE86]">
                                            Explore Weave
                                        </span>
                                        <span className="w-8 h-8 rounded-full glass-pill flex items-center justify-center text-[#D8BE86] group-hover:bg-[#D8BE86] group-hover:text-charcoal transition-all">
                                            <ArrowUpRight size={15} />
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Live Catalog Browser */}
                <div className="pt-8 border-t border-[#D8BE86]/15 space-y-10">
                    <div className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D8BE86] mr-2">
                                <SlidersHorizontal size={13} />
                                Filter:
                            </span>
                            {['All', 'Kanchipuram', 'Banarasi', 'Bridal', 'Uppada', 'Designer', 'Soft Silk'].map((weave) => {
                                const active = selectedWeave === weave;
                                return (
                                    <button
                                        key={weave}
                                        onClick={() => setSelectedWeave(weave)}
                                        className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                                            active
                                                ? 'bg-[#D8BE86] text-charcoal'
                                                : 'glass-pill text-ivory/75 hover:text-[#D8BE86]'
                                        }`}
                                    >
                                        {weave}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-3 self-end lg:self-auto">
                            <span className="text-[10px] uppercase tracking-widest text-ivory/50 font-semibold">
                                {filteredSarees.length} Results
                            </span>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="glass-pill px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#D8BE86] outline-none cursor-pointer bg-charcoal"
                            >
                                <option value="newest" className="bg-charcoal text-ivory">Newest First</option>
                                <option value="price-asc" className="bg-charcoal text-ivory">Price: Low to High</option>
                                <option value="price-desc" className="bg-charcoal text-ivory">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {loadingProducts ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                            {[1, 2, 3, 4].map((n) => (
                                <div key={n} className="aspect-[3/4] rounded-2xl glass-card animate-pulse" />
                            ))}
                        </div>
                    ) : filteredSarees.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                            {filteredSarees.map((saree, idx) => (
                                <SareeCard key={saree.id || idx} saree={saree} delay={idx * 0.05} />
                            ))}
                        </div>
                    ) : (
                        <div className="glass-panel rounded-2xl p-14 text-center max-w-xl mx-auto">
                            <h3 className="font-heading text-2xl text-ivory mb-2">No Sarees in {selectedWeave}</h3>
                            <p className="text-xs text-ivory/60 mb-5">
                                Try selecting All weaves or explore another heritage collection above.
                            </p>
                            <button
                                onClick={() => setSelectedWeave('All')}
                                className="px-6 py-2.5 bg-[#D8BE86] text-charcoal rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                            >
                                Show All Weaves
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CollectionsPage;
