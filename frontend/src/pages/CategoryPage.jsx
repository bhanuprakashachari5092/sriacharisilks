import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import SareeCard from '../components/SareeCard';
import { supabase } from '../lib/supabase';
import { productCategories } from '../data/products';

const CategoryPage = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [collections, setCollections] = useState([]);
    const [categoryInfo, setCategoryInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Find category info safely from local metadata
        const info = productCategories.find(c => c.id === category);
        setCategoryInfo(info);

        // Fetch products from API (Dynamic Loading)
        const fetchCategoryProducts = async () => {
            setLoading(true);
            try {
                // Determine the exact string to match in Supabase
                // E.g., URL 'soft-silk' -> Database 'Soft Silk'
                let dbCategoryName = category;
                if (info && info.name) {
                    dbCategoryName = info.name; // E.g., "Soft Silk"
                } else {
                    const normalizedParam = category.toLowerCase().replace('-', ' ');
                    dbCategoryName = normalizedParam.charAt(0).toUpperCase() + normalizedParam.slice(1);
                }
                
                // Fetch from Supabase
                const { data, error } = await supabase
                    .from('collections')
                    .select('*')
                    .eq('category', dbCategoryName)
                    .eq('status', 'Live')
                    .order('created_at', { ascending: false });

                if (error) throw error;
                setCollections(data || []);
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
        <div className="pt-32 pb-24 min-h-screen bg-cream">
            <div className="lux-container">
                
                {/* Header Section */}
                <div className="mb-24 animate-luxury-fade">
                    <button 
                        onClick={() => navigate('/collections')}
                        className="inline-flex items-center gap-3 text-gold hover:text-maroon transition-all text-[10px] font-bold uppercase tracking-[0.4em] mb-12 group"
                    >
                        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-2" />
                        Back to Collections
                    </button>
 
                    <div className="text-center">
                        <span className="text-[10px] font-bold tracking-[0.5em] text-gold uppercase mb-4 block">Archive</span>
                        <h1 className="text-4xl md:text-7xl font-heading text-maroon font-bold uppercase mb-8 tracking-wide leading-tight">
                            {categoryInfo ? categoryInfo.name : category.replace('-', ' ')}
                        </h1>
                        <div className="luxury-divider"></div>
                        <p className="font-body text-dark/70 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed font-light">
                            {categoryInfo ? categoryInfo.description : `Explore our exquisite collection of ${category.replace('-', ' ')} sarees.`}
                        </p>
                    </div>
                </div>

                {/* Products Grid Container */}
                <div className="min-h-[400px] flex flex-col items-center justify-center">
                    {loading ? (
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-10 h-10 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-xs uppercase tracking-widest text-dark/50 font-bold">Connecting to Archive...</p>
                        </div>
                    ) : collections.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
                            {collections.map((product, index) => (
                                <SareeCard 
                                    key={product.id || index} 
                                    saree={product} 
                                    delay={index * 0.1}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 px-10 fade-in border border-gold/10 rounded-3xl bg-white/50 backdrop-blur-sm shadow-sm max-w-xl">
                            <h3 className="text-xl md:text-2xl font-heading text-dark/80 mb-3 tracking-wide uppercase">Empty Collection</h3>
                            <p className="text-dark/60 text-sm leading-relaxed max-w-sm mx-auto">
                                Products will appear here once they are added from the admin panel.
                            </p>
                            <div className="w-12 h-[1px] bg-gold/30 mx-auto mt-6"></div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;
