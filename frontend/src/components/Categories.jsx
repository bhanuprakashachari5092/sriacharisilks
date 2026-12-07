import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { productCategories } from '../data/products';

// The categories listed here will stay synced with your central product data.
// 'span' property defines the grid layout for each card.
const categoriesLayout = [
  { id: 'uppada', span: 'col-span-1 md:col-span-2 row-span-1' },
  { id: 'kanchipuram', span: 'col-span-1 row-span-1' },
  { id: 'designer', span: 'col-span-1 row-span-1' },
  { id: 'soft-silk', span: 'col-span-1 row-span-1' },
  { id: 'banarasi', span: 'col-span-1 md:col-span-2 row-span-1' }
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="section-padding bg-[#120E0D] text-ivory border-t border-gold/15 relative overflow-hidden" id="categories">
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(82, 18, 29, 0.55), transparent 60%)'
        }}
      />
      <div className="lux-container text-center relative z-10">
        
        <div className="luxury-divider"></div>
        <h2 className="text-4xl md:text-5xl font-heading text-ivory font-bold mb-4 uppercase tracking-[0.1em]">
          Shop by <span className="italic font-light text-[#D8BE86]">Category</span>
        </h2>
        <p className="font-body text-[11px] font-bold tracking-[0.4em] text-ivory/60 uppercase mb-16">
          A World of Weaves
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 lg:gap-8 min-h-[600px] md:h-[600px] lg:h-[800px]">
          {productCategories.map((cat, index) => {
            const layout = categoriesLayout.find(l => l.id === cat.id) || { span: 'col-span-1' };
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onClick={() => navigate(`/collections/${cat.id}`)}
                className={`${layout.span} group relative rounded-xl border border-gold/25 hover:border-[#D8BE86] overflow-hidden shadow-2xl transition-all duration-500 bg-[#1E1817] cursor-pointer min-h-[250px] md:h-auto block`}
              >
              <div className="block w-full h-full">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white text-center items-center">
                    <h3 className="text-2xl md:text-3xl font-heading mb-4 tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 font-medium group-hover:text-gold">
                      {cat.name}
                    </h3>
                    <div className="w-8 h-[2px] bg-gold group-hover:w-full max-w-[50px] transition-all duration-700"></div>
                  </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
