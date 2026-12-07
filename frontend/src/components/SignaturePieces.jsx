import React from 'react';
import { motion } from 'framer-motion';

const SignaturePieces = () => {
    return (
        <section className="section-padding bg-white" id="signature">
            <div className="lux-container text-center">
                <div className="luxury-divider"></div>
                <h2 className="text-4xl md:text-5xl font-heading text-maroon font-bold mb-4 uppercase tracking-[0.1em]">
                    Signature <span className="italic font-light text-gold">Pieces</span>
                </h2>
                <p className="font-body text-[11px] font-bold tracking-[0.4em] text-dark/70 uppercase mb-16">
                    Limited Run Masterpieces
                </p>

                {/* Staggered Portfolio Layout */}
                <div className="flex flex-col md:flex-row gap-16 justify-center max-w-5xl mx-auto">
                    {/* Piece 1 */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center group"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-xl shadow-lg mb-8 bg-cream border border-gold/10">
                            <img src="/images/kanchipuram_saree_1773046386955.png" alt="Signature Emerald" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h3 className="text-2xl font-heading text-dark mb-2">The Royal Rajavamsam</h3>
                        <p className="text-xs tracking-[0.2em] font-bold text-maroon uppercase mb-4">₹ 1,25,000</p>
                        <p className="text-dark/60 font-light text-sm">Woven over 45 days with pure zari.</p>
                    </motion.div>

                    {/* Piece 2 - Staggered Offset */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex-1 text-center group md:mt-24"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-xl shadow-lg mb-8 bg-cream border border-gold/10">
                            <img src="/images/bridal_saree_1773046371148.png" alt="Signature Crimson" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h3 className="text-2xl font-heading text-dark mb-2">The Ahalya Crimson</h3>
                        <p className="text-xs tracking-[0.2em] font-bold text-maroon uppercase mb-4">₹ 1,85,000</p>
                        <p className="text-dark/60 font-light text-sm">A bridal heirbloom featuring real gold motifs.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SignaturePieces;
