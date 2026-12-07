import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import SareeCard from './SareeCard';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DynamicCategoryShowcase = () => {
    const [collectionsByCategory, setCollectionsByCategory] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCollections = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('collections')
                    .select('*')
                    .eq('status', 'Live')
                    .order('created_at', { ascending: false });

                if (error) throw error;

                // Group by category
                const grouped = {};
                if (data) {
                    data.forEach(item => {
                        const cat = item.category || 'Exclusive';
                        if (!grouped[cat]) {
                            grouped[cat] = [];
                        }
                        // Limit to top 4 recent products per category for homepage visibility
                        if (grouped[cat].length < 4) {
                            grouped[cat].push(item);
                        }
                    });
                }
                setCollectionsByCategory(grouped);
            } catch (err) {
                console.error("Error fetching homepage collections:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCollections();
    }, []);

    // Don't render component if no products found or still loading
    if (loading || Object.keys(collectionsByCategory).length === 0) {
        return null;
    }

    return (
        <div className="bg-white">
            {Object.entries(collectionsByCategory).map(([category, products], index) => (
                <section key={category} className={`py-16 ${index !== 0 ? 'border-t border-gold/10 pt-24' : ''}`}>
                    <div className="lux-container relative">
                        {/* Header for Category */}
                        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-heading text-maroon font-bold uppercase tracking-wide">
                                    {category} <span className="italic font-light text-gold">Latest</span>
                                </h2>
                                <p className="text-[10px] font-bold tracking-[0.4em] text-dark/50 uppercase mt-4">
                                    New Arrivals in {category}
                                </p>
                            </div>
                            
                            <button 
                                onClick={() => navigate(`/collections/${category.toLowerCase().replace(/\s+/g, '-')}`)}
                                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] px-8 py-3.5 border border-gold/30 rounded-md hover:bg-gold hover:text-white transition-all duration-300 group"
                            >
                                View All
                                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>

                        {/* Products Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {products.map((product, idx) => (
                                <SareeCard key={product.id} saree={product} delay={idx * 0.1} />
                            ))}
                        </div>
                    </div>
                </section>
            ))}
        </div>
    );
};

export default DynamicCategoryShowcase;
