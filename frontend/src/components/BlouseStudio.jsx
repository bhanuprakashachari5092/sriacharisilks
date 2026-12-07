import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag, RotateCw, Check } from 'lucide-react';
import { useStore, DEFAULT_BLOUSE_CONFIG, getProductImages } from '../context/StoreContext';

const BLOUSE_STYLES = [
    { name: 'Matching Saree Blouse', color: '#52121D' },
    { name: 'Antique Gold Brocade', color: '#8A6728' },
    { name: 'Deep Burgundy Velvet', color: '#351018' },
    { name: 'Ivory Tissue Silk', color: '#D8CCB8' },
    { name: 'Emerald Zari Silk', color: '#1B4332' }
];

const NECK_DESIGNS = [
    'Temple Boat Neck',
    'Deep U-Cut',
    'Sweetheart',
    'High Collar Heritage',
    'Square Zari'
];

const SLEEVE_DESIGNS = [
    'Elbow Length',
    'Cap Sleeve',
    'Full Bridal Sleeve',
    'Sleeveless'
];

const BACK_DESIGNS = [
    'Classic Dori Tie-Back',
    'Keyhole Motif',
    'Deep V-Zari',
    'Sheer Net Embellished'
];

const BlouseIllustration = ({ config, view }) => {
    const { fabricColor, neck, sleeve, back } = config;
    const isLight = fabricColor === '#D8CCB8';
    const zariColor = '#B08A45';

    // Neckline path for front view
    const getFrontNeckPath = () => {
        switch (neck) {
            case 'Temple Boat Neck':
                return 'M 108 72 Q 150 92 192 72';
            case 'Deep U-Cut':
                return 'M 116 70 Q 150 142 184 70';
            case 'Sweetheart':
                return 'M 114 72 Q 132 108 150 96 Q 168 108 186 72';
            case 'High Collar Heritage':
                return 'M 124 64 L 124 76 Q 150 84 176 76 L 176 64';
            case 'Square Zari':
            default:
                return 'M 116 70 L 116 112 L 184 112 L 184 70';
        }
    };

    // Back cut path for back view
    const getBackCutPath = () => {
        switch (back) {
            case 'Keyhole Motif':
                return 'M 125 72 Q 150 84 175 72 M 150 95 C 132 95 130 132 150 145 C 170 132 168 95 150 95 Z';
            case 'Deep V-Zari':
                return 'M 114 70 L 150 155 L 186 70';
            case 'Sheer Net Embellished':
                return 'M 116 72 Q 150 86 184 72 L 184 138 Q 150 152 116 138 Z';
            case 'Classic Dori Tie-Back':
            default:
                return 'M 116 70 Q 150 148 184 70';
        }
    };

    const getSleevePaths = () => {
        if (sleeve === 'Sleeveless') return null;
        if (sleeve === 'Cap Sleeve') {
            return {
                left: 'M 94 74 L 68 96 L 80 116 L 96 106 Z',
                right: 'M 206 74 L 232 96 L 220 116 L 204 106 Z',
                leftZari: 'M 68 96 L 80 116',
                rightZari: 'M 232 96 L 220 116'
            };
        }
        if (sleeve === 'Full Bridal Sleeve') {
            return {
                left: 'M 94 74 L 46 196 L 68 206 L 96 112 Z',
                right: 'M 206 74 L 254 196 L 232 206 L 204 112 Z',
                leftZari: 'M 46 196 L 68 206',
                rightZari: 'M 254 196 L 232 206'
            };
        }
        // Elbow Length
        return {
            left: 'M 94 74 L 56 146 L 78 158 L 96 110 Z',
            right: 'M 206 74 L 244 146 L 222 158 L 204 110 Z',
            leftZari: 'M 56 146 L 78 158',
            rightZari: 'M 244 146 L 222 158'
        };
    };

    const sleeves = getSleevePaths();

    return (
        <svg viewBox="0 0 300 280" className="w-full max-w-[300px] h-auto drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]">
            <defs>
                <linearGradient id="silkGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={fabricColor} />
                    <stop offset="55%" stopColor={fabricColor} stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#171312" stopOpacity="0.75" />
                </linearGradient>
            </defs>

            {/* Sleeves */}
            {sleeves && (
                <g>
                    <path d={sleeves.left} fill="url(#silkGrad)" stroke={zariColor} strokeWidth="2" />
                    <path d={sleeves.right} fill="url(#silkGrad)" stroke={zariColor} strokeWidth="2" />
                    <path d={sleeves.leftZari} stroke={zariColor} strokeWidth="6" strokeLinecap="round" />
                    <path d={sleeves.rightZari} stroke={zariColor} strokeWidth="6" strokeLinecap="round" />
                </g>
            )}

            {/* Main Torso */}
            <path
                d="M 94 74 L 116 68 L 184 68 L 206 74 L 198 198 Q 150 210 102 198 Z"
                fill="url(#silkGrad)"
                stroke={zariColor}
                strokeWidth="2.5"
            />

            {/* Waist Zari Border */}
            <path
                d="M 102 190 Q 150 202 198 190"
                fill="none"
                stroke={zariColor}
                strokeWidth="7"
            />

            {/* Neck or Back Cutout */}
            {view === 'front' ? (
                <>
                    <path
                        d={`${getFrontNeckPath()} L 184 68 L 116 68 Z`}
                        fill="#171312"
                    />
                    <path
                        d={getFrontNeckPath()}
                        fill="none"
                        stroke={zariColor}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Subtle princess dart lines */}
                    <path d="M 126 118 Q 130 155 124 188" fill="none" stroke={isLight ? '#8A6728' : '#B08A45'} strokeOpacity="0.45" strokeWidth="1.2" />
                    <path d="M 174 118 Q 170 155 176 188" fill="none" stroke={isLight ? '#8A6728' : '#B08A45'} strokeOpacity="0.45" strokeWidth="1.2" />
                </>
            ) : (
                <>
                    <path
                        d={getBackCutPath()}
                        fill={back === 'Sheer Net Embellished' ? 'rgba(246,240,231,0.16)' : '#171312'}
                        stroke={zariColor}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {back === 'Classic Dori Tie-Back' && (
                        <g stroke={zariColor} strokeWidth="2">
                            <line x1="120" y1="84" x2="180" y2="84" strokeDasharray="3 2" />
                            <circle cx="150" cy="84" r="4" fill={zariColor} />
                            <line x1="150" y1="88" x2="142" y2="108" />
                            <line x1="150" y1="88" x2="158" y2="108" />
                        </g>
                    )}
                </>
            )}
        </svg>
    );
};

const BlouseStudio = () => {
    const { products, active3DProduct, selectedProduct, addToCart } = useStore();
    const [config, setConfig] = useState({ ...DEFAULT_BLOUSE_CONFIG });
    const [previewSide, setPreviewSide] = useState('front');
    const [savedToast, setSavedToast] = useState(false);

    const targetProduct = active3DProduct || selectedProduct || products[0] || null;
    const thumb = getProductImages(targetProduct)[0] || '/images/kanchipuram_saree_1773046386955.png';

    const handleSaveToCart = () => {
        if (!targetProduct) return;
        addToCart(targetProduct, config);
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 2500);
    };

    return (
        <section
            id="blouse-studio"
            className="py-24 bg-[#171312] text-ivory border-t border-gold/15 relative"
        >
            <div className="lux-container">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div>
                        <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.45em] uppercase text-gold mb-3">
                            <Sparkles size={12} />
                            Bespoke Tailoring
                        </span>
                        <h2 className="text-4xl md:text-5xl font-heading text-ivory font-bold uppercase tracking-wide">
                            Blouse Design <span className="italic font-light text-gold">Studio</span>
                        </h2>
                    </div>

                    {targetProduct && (
                        <div className="flex items-center gap-3 bg-[#1E1817] border border-gold/25 px-4 py-2.5 rounded-xl">
                            <img
                                src={thumb}
                                alt={targetProduct.name}
                                className="w-10 h-12 object-cover rounded border border-gold/30"
                            />
                            <div>
                                <span className="text-[9px] uppercase tracking-widest text-gold block font-bold">
                                    Paired Saree
                                </span>
                                <span className="font-heading text-base text-ivory">{targetProduct.name}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                    {/* Left 5 Cols: Front & Back Tailored Preview */}
                    <div className="lg:col-span-5 bg-gradient-to-b from-[#231918] to-[#140F0E] border border-gold/30 rounded-2xl p-8 flex flex-col items-center justify-between relative">
                        <div className="w-full flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
                                {previewSide === 'front' ? 'Front Silhouette' : 'Back Silhouette'}
                            </span>
                            <div className="flex bg-charcoal rounded-lg p-1 border border-gold/25">
                                <button
                                    onClick={() => setPreviewSide('front')}
                                    className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                                        previewSide === 'front' ? 'bg-gold text-charcoal' : 'text-ivory/70 hover:text-ivory'
                                    }`}
                                >
                                    Front
                                </button>
                                <button
                                    onClick={() => setPreviewSide('back')}
                                    className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                                        previewSide === 'back' ? 'bg-gold text-charcoal' : 'text-ivory/70 hover:text-ivory'
                                    }`}
                                >
                                    Back
                                </button>
                            </div>
                        </div>

                        <motion.div
                            key={`${previewSide}-${config.fabricColor}-${config.neck}-${config.sleeve}-${config.back}`}
                            initial={{ opacity: 0.7, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.35 }}
                            className="my-8 flex items-center justify-center w-full"
                        >
                            <BlouseIllustration config={config} view={previewSide} />
                        </motion.div>

                        <div className="w-full pt-4 border-t border-gold/15 flex items-center justify-between text-xs text-ivory/70">
                            <span>{config.style}</span>
                            <button
                                onClick={() => setPreviewSide((s) => (s === 'front' ? 'back' : 'front'))}
                                className="inline-flex items-center gap-1.5 text-gold text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-ivory"
                            >
                                <RotateCw size={12} />
                                Flip View
                            </button>
                        </div>
                    </div>

                    {/* Right 7 Cols: Customization Controls */}
                    <div className="lg:col-span-7 bg-[#1E1817] border border-gold/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
                        <div className="space-y-6">
                            {/* Style & Fabric */}
                            <div className="space-y-2.5">
                                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold block">
                                    1. Blouse Fabric & Style
                                </label>
                                <div className="flex flex-wrap gap-2.5">
                                    {BLOUSE_STYLES.map((st) => {
                                        const active = config.style === st.name;
                                        return (
                                            <button
                                                key={st.name}
                                                onClick={() =>
                                                    setConfig((c) => ({ ...c, style: st.name, fabricColor: st.color }))
                                                }
                                                className={`px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center gap-2 transition-all cursor-pointer ${
                                                    active
                                                        ? 'bg-maroon border-gold text-ivory font-semibold'
                                                        : 'border-gold/20 text-ivory/75 hover:border-gold/60'
                                                }`}
                                            >
                                                <span
                                                    className="w-3 h-3 rounded-full border border-white/40"
                                                    style={{ backgroundColor: st.color }}
                                                />
                                                {st.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Neck Design */}
                            <div className="space-y-2.5">
                                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold block">
                                    2. Neck Design
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {NECK_DESIGNS.map((neck) => {
                                        const active = config.neck === neck;
                                        return (
                                            <button
                                                key={neck}
                                                onClick={() => {
                                                    setConfig((c) => ({ ...c, neck }));
                                                    setPreviewSide('front');
                                                }}
                                                className={`px-3.5 py-2 rounded-lg text-xs border transition-all cursor-pointer ${
                                                    active
                                                        ? 'bg-gold text-charcoal border-gold font-bold'
                                                        : 'border-gold/20 text-ivory/75 hover:border-gold/60'
                                                }`}
                                            >
                                                {neck}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sleeve Selection */}
                            <div className="space-y-2.5">
                                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold block">
                                    3. Sleeve Length
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {SLEEVE_DESIGNS.map((sleeve) => {
                                        const active = config.sleeve === sleeve;
                                        return (
                                            <button
                                                key={sleeve}
                                                onClick={() => setConfig((c) => ({ ...c, sleeve }))}
                                                className={`px-3.5 py-2 rounded-lg text-xs border transition-all cursor-pointer ${
                                                    active
                                                        ? 'bg-gold text-charcoal border-gold font-bold'
                                                        : 'border-gold/20 text-ivory/75 hover:border-gold/60'
                                                }`}
                                            >
                                                {sleeve}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Back Design */}
                            <div className="space-y-2.5">
                                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold block">
                                    4. Back Design
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {BACK_DESIGNS.map((back) => {
                                        const active = config.back === back;
                                        return (
                                            <button
                                                key={back}
                                                onClick={() => {
                                                    setConfig((c) => ({ ...c, back }));
                                                    setPreviewSide('back');
                                                }}
                                                className={`px-3.5 py-2 rounded-lg text-xs border transition-all cursor-pointer ${
                                                    active
                                                        ? 'bg-gold text-charcoal border-gold font-bold'
                                                        : 'border-gold/20 text-ivory/75 hover:border-gold/60'
                                                }`}
                                            >
                                                {back}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="pt-5 border-t border-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-xs text-ivory/65">
                                Saved configuration will be attached to your saree in the cart.
                            </div>
                            <button
                                onClick={handleSaveToCart}
                                disabled={!targetProduct}
                                className="w-full sm:w-auto px-7 py-3.5 bg-gold hover:bg-ivory disabled:opacity-50 text-charcoal rounded-lg text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                            >
                                {savedToast ? <Check size={15} /> : <ShoppingBag size={15} />}
                                {savedToast ? 'Saved to Bag' : 'Save Blouse & Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlouseStudio;
