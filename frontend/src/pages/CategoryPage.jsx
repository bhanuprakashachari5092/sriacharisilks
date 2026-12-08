import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SareeCard from '../components/SareeCard';
import { fetchCollections as fetchSheetsCollections } from '../lib/sheetsApi';
import { productCategories } from '../data/products';

const CategoryPage = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [collections, setCollections] = useState([]);
    const [categoryInfo, setCategoryInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const info = productCategories.find(c => c.id === category);
        setCategoryInfo(info);

        const fetchCategoryProducts = async () => {
            setLoading(true);
            try {
                let dbCategoryName = category;
                if (info && info.name) {
                    dbCategoryName = info.name;
                } else {
                    const normalizedParam = category.toLowerCase().replace('-', ' ');
                    dbCategoryName = normalizedParam.charAt(0).toUpperCase() + normalizedParam.slice(1);
                }

                const allLive = await fetchSheetsCollections({ includeDrafts: false });
                const filtered = allLive.filter(
                    (item) => (item.category || '').toLowerCase() === dbCategoryName.toLowerCase()
                );
                setCollections(filtered);
            } catch (err) {
                console.error("Error fetching products:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryProducts();
        window.scrollTo(0, 0);
    }, [category]);

    return (
        <div className="pt-16 pb-28 min-h-screen bg-[#120E0D] text-ivory relative overflow-hidden">
            <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 25% 15%, rgba(82, 18, 29, 0.55), transparent 50%), radial-gradient(circle at 80% 80%, rgba(176, 138, 69, 0.14), transparent 50%)'
                }}
            />

            <div className="lux-container relative z-10">
                {/* Header Section */}
                <div className="mb-16 animate-luxury-fade">
                    <button
                        onClick={() => navigate('/collections')}
                        className="glass-pill px-4 py-2 rounded-full inline-flex items-center gap-2.5 text-[#D8BE86] hover:text-ivory transition-all text-[10px] font-bold uppercase tracking-[0.3em] mb-10 group cursor-pointer"
                    >
                        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                        Back to Collections
                    </button>

                    <div className="text-center">
                        <span className="text-[10px] font-bold tracking-[0.5em] text-[#D8BE86] uppercase mb-4 block">
                            Archive
                        </span>
                        <h1 className="text-4xl md:text-7xl font-heading text-ivory font-bold uppercase mb-6 tracking-wide leading-tight">
                            {categoryInfo ? categoryInfo.name : category.replace('-', ' ')}
                        </h1>
                        <div className="luxury-divider"></div>
                        <p className="font-body text-ivory/75 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed font-light">
                            {categoryInfo ? categoryInfo.description : `Explore our exquisite collection of ${category.replace('-', ' ')} sarees.`}
                        </p>
                    </div>
                </div>

                {/* Products Grid Container */}
                <div className="min-h-[400px] flex flex-col items-center justify-center">
                    {loading ? (
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-10 h-10 border-4 border-[#D8BE86] border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-xs uppercase tracking-widest text-ivory/60 font-bold">Connecting to Archive...</p>
                        </div>
                    ) : collections.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
                            {collections.map((product, index) => (
                                <SareeCard
                                    key={product.id || index}
                                    saree={product}
                                    delay={index * 0.08}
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
