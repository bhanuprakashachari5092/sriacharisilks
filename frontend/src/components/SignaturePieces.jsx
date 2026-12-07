import React from 'react';
import { motion } from 'framer-motion';

const SignaturePieces = () => {
    return (
        <section className="section-padding bg-[#120E0D] text-ivory border-t border-gold/15" id="signature">
            <div className="lux-container text-center">
                <div className="luxury-divider"></div>
                <h2 className="text-4xl md:text-5xl font-heading text-ivory font-bold mb-4 uppercase tracking-[0.1em]">
                    Signature <span className="italic font-light text-[#D8BE86]">Pieces</span>
                </h2>
                <p className="font-body text-[11px] font-bold tracking-[0.4em] text-ivory/60 uppercase mb-16">
                    Limited Run Masterpieces
                </p>

                {/* Staggered Portfolio Layout */}
                <div className="flex flex-col md:flex-row gap-12 lg:gap-16 justify-center max-w-5xl mx-auto">
                    {/* Piece 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center group"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl mb-6 bg-[#1E1817] border border-gold/25 group-hover:border-[#D8BE86] transition-colors">
                            <img
                                src="/images/kanchipuram_saree_1773046386955.png"
                                alt="The Royal Rajavamsam"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <h3 className="text-2xl font-heading text-ivory mb-2 group-hover:text-[#D8BE86] transition-colors">
                            The Royal Rajavamsam
                        </h3>
                        <p className="text-xs tracking-[0.25em] font-bold text-[#D8BE86] uppercase mb-3">
                            ₹ 1,25,000
                        </p>
                        <p className="text-ivory/65 font-light text-sm">
                            Woven over 45 days with pure zari.
                        </p>
                    </motion.div>

                    {/* Piece 2 - Staggered Offset */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 text-center group md:mt-20"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl mb-6 bg-[#1E1817] border border-gold/25 group-hover:border-[#D8BE86] transition-colors">
                            <img
                                src="/images/bridal_saree_1773046371148.png"
                                alt="The Ahalya Crimson"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <h3 className="text-2xl font-heading text-ivory mb-2 group-hover:text-[#D8BE86] transition-colors">
                            The Ahalya Crimson
                        </h3>
                        <p className="text-xs tracking-[0.25em] font-bold text-[#D8BE86] uppercase mb-3">
                            ₹ 1,85,000
                        </p>
                        <p className="text-ivory/65 font-light text-sm">
                            A bridal heirloom featuring real gold motifs.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SignaturePieces;
