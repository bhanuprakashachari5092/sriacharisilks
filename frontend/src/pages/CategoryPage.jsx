import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import SareeCard from '../components/SareeCard';
import { fetchCollections as fetchSheetsCollections, getCachedCollections } from '../lib/sheetsApi';
import { productCategories } from '../data/products';
import { applySeo } from '../lib/seo';

const CategoryPage = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [collections, setCollections] = useState([]);
    const [categoryInfo, setCategoryInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('newest');

    useEffect(() => {
        const info = productCategories.find((c) => c.id === category);
        setCategoryInfo(info);
        const label = info ? info.name : category.replace('-', ' ');
        applySeo({
            title: `${label} Silk Sarees — SRI ACHARI SILKS`,
            description: info?.description || `Explore authentic handcrafted ${label} pure silk sarees at Sri Achari Silks.`,
            path: `/collections/${category}`,
            image: info?.image,
            jsonLd: [
                {
                    '@context': 'https://schema.org',
                    '@type': 'CollectionPage',
                    name: `${label} Silk Sarees`,
                    url: `https://www.sriacharisilks.live/collections/${category}`
                },
                {
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sriacharisilks.live/' },
                        { '@type': 'ListItem', position: 2, name: 'Collections', item: 'https://www.sriacharisilks.live/collections' },
                        { '@type': 'ListItem', position: 3, name: label, item: `https://www.sriacharisilks.live/collections/${category}` }
                    ]
                }
            ]
        });

        const fetchCategoryProducts = async () => {
            let dbCategoryName = category;
            if (info && info.name) {
                dbCategoryName = info.name;
            } else {
                const normalizedParam = category.toLowerCase().replace('-', ' ');
                dbCategoryName = normalizedParam.charAt(0).toUpperCase() + normalizedParam.slice(1);
            }

            const cached = getCachedCollections({ includeDrafts: false }).filter(
                (item) => (item.category || '').toLowerCase() === dbCategoryName.toLowerCase()
            );
            if (cached.length > 0) {
                setCollections(cached);
                setLoading(false);
            } else {
                setLoading(true);
            }

            try {
                const allLive = await fetchSheetsCollections({ includeDrafts: false });
                const filtered = allLive.filter(
                    (item) => (item.category || '').toLowerCase() === dbCategoryName.toLowerCase()
                );
                setCollections(filtered);
            } catch (err) {
                console.error('Error fetching products:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryProducts();
        window.scrollTo(0, 0);
    }, [category]);

    const sortedCollections = useMemo(() => {
        const list = [...collections];
        if (sortBy === 'price-asc') {
            list.sort((a, b) => Number(a.cost || 0) - Number(b.cost || 0));
        } else if (sortBy === 'price-desc') {
            list.sort((a, b) => Number(b.cost || 0) - Number(a.cost || 0));
        }
        return list;
    }, [collections, sortBy]);

    return (
        <div className="pt-14 pb-28 min-h-screen bg-[#120E0D] text-ivory relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 25% 15%, rgba(82, 18, 29, 0.6), transparent 50%), radial-gradient(circle at 80% 80%, rgba(176, 138, 69, 0.14), transparent 50%)'
                }}
            />

            <div className="lux-container relative z-10">
                {/* Header Section */}
                <div className="mb-12 animate-luxury-fade">
                    <button
                        onClick={() => navigate('/collections')}
                        className="glass-pill px-4 py-2 rounded-full inline-flex items-center gap-2.5 text-[#D8BE86] hover:text-ivory transition-all text-[10px] font-bold uppercase tracking-[0.3em] mb-10 group cursor-pointer"
                    >
                        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                        Back to Collections
                    </button>

                    <div className="text-center max-w-3xl mx-auto">
                        <span className="glass-pill px-4 py-1.5 rounded-full inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.4em] text-[#D8BE86] uppercase mb-5">
                            <Sparkles size={12} />
                            Weave Archive
                        </span>
                        <h1 className="text-4xl md:text-7xl font-heading text-ivory font-bold uppercase mb-5 tracking-wide leading-tight">
                            {categoryInfo ? categoryInfo.name : category.replace('-', ' ')}
                        </h1>
                        <div className="luxury-divider"></div>
                        <p className="font-body text-ivory/75 text-sm md:text-lg leading-relaxed font-light">
                            {categoryInfo ? categoryInfo.description : `Explore our exquisite collection of ${category.replace('-', ' ')} sarees.`}
                        </p>
                    </div>
                </div>

                {/* Glassmorphic Weave Switcher & Sort Bar */}
                <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        {productCategories.map((cat) => {
                            const active = cat.id === category;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => navigate(`/collections/${cat.id}`)}
                                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                                        active
                                            ? 'bg-[#D8BE86] text-charcoal'
                                            : 'glass-pill text-ivory/75 hover:text-[#D8BE86]'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-3 self-end lg:self-auto">
                        <span className="text-[10px] uppercase tracking-widest text-ivory/55 font-semibold">
                            {sortedCollections.length} {sortedCollections.length === 1 ? 'Piece' : 'Pieces'}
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

                {/* Products Grid Container */}
                <div className="min-h-[360px] flex flex-col items-center justify-center">
                    {loading ? (
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-10 h-10 border-4 border-[#D8BE86] border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-xs uppercase tracking-widest text-ivory/60 font-bold">Connecting to Archive...</p>
                        </div>
                    ) : sortedCollections.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
                            {sortedCollections.map((product, index) => (
                                <SareeCard
                                    key={product.id || index}
                                    saree={product}
                                    delay={index * 0.06}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 px-10 glass-panel rounded-3xl max-w-xl">
                            <h3 className="text-xl md:text-2xl font-heading text-ivory mb-3 tracking-wide uppercase">Empty Collection</h3>
                            <p className="text-ivory/65 text-sm leading-relaxed max-w-sm mx-auto">
                                Products will appear here once they are added from the admin panel.
                            </p>
                            <div className="w-12 h-[1px] bg-gold/40 mx-auto mt-6"></div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
