import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productCategories } from '../data/products';

const InstagramIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const FacebookIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const TwitterIcon = ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const Footer = () => {
    const images = [
        '/images/hero_saree_1773046351760.png',
        '/images/bridal_saree_1773046371148.png',
        '/images/kanchipuram_saree_1773046386955.png',
        '/images/heritage_weaver_1773046464555.png'
    ];

    return (
        <footer className="bg-dark text-cream pt-24 pb-12 border-t border-gold/20 selection:bg-gold selection:text-dark">
            <div className="lux-container text-center lg:text-left grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                
                {/* Brand Identity */}
                <div className="lg:col-span-4 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
                    <h2 className="text-4xl lg:text-5xl font-heading text-white tracking-widest font-bold uppercase">
                        Sri Achari
                    </h2>
                    <h3 className="text-2xl font-heading text-[#D8BE86] italic font-light tracking-[0.3em] -mt-4">Silks</h3>
                    <p className="font-body font-light text-cream/70 text-sm leading-loose max-w-sm mt-6">
                        Preserving the legacy of India's royal courts through masterfully handwoven pure silk and authentic zari.
                    </p>
                    <div className="flex items-center gap-6 text-gold mt-8">
                        <a href="#" aria-label="Instagram" className="hover:text-white transition-all duration-300 hover:scale-110"><InstagramIcon size={20} /></a>
                        <a href="#" aria-label="Facebook" className="hover:text-white transition-all duration-300 hover:scale-110"><FacebookIcon size={20} /></a>
                        <a href="#" aria-label="Twitter" className="hover:text-white transition-all duration-300 hover:scale-110"><TwitterIcon size={20} /></a>
                    </div>
                </div>

                {/* Explore Links */}
                <div className="lg:col-span-2 space-y-8 text-center lg:text-left">
                    <h4 className="text-[12px] tracking-[0.3em] font-extrabold uppercase text-gold">Boutique</h4>
                    <ul className="space-y-4">
                        {productCategories.slice(0, 4).map((cat) => (
                            <li key={cat.id}>
                                <Link to={`/collections/${cat.id}`} className="text-cream/60 hover:text-white text-xs font-light tracking-widest uppercase transition-colors">
                                    {cat.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link to="/" className="text-cream/60 hover:text-white text-xs font-light tracking-widest uppercase transition-colors">
                                Heritage Story
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact Links */}
                <div className="lg:col-span-3 space-y-8 text-center lg:text-left">
                    <h4 className="text-[12px] tracking-[0.3em] font-extrabold uppercase text-gold">The Atelier</h4>
                    <div className="space-y-6 text-cream/70 text-sm font-light">
                        <a 
                            href="https://maps.app.goo.gl/CQaD8wtft7ibHtbc8" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex flex-col lg:flex-row items-center gap-4 hover:text-white transition-colors group"
                        >
                            <MapPin size={18} className="text-gold shrink-0 group-hover:scale-110 transition-transform" />
                            <p>Dharmavaram Silk Market,<br/>Dharmavaram, Andhra Pradesh, India</p>
                        </a>
                        <a 
                            href="tel:+919121397095"
                            className="flex flex-col lg:flex-row items-center gap-4 hover:text-white transition-colors group"
                        >
                            <Phone size={18} className="text-gold shrink-0 group-hover:scale-110 transition-transform" />
                            <p>+91 91213 97095</p>
                        </a>
                        <a 
                            href="mailto:sriacharis@gmail.com"
                            className="flex flex-col lg:flex-row items-center gap-4 hover:text-white transition-colors group"
                        >
                            <Mail size={18} className="text-gold shrink-0 group-hover:scale-110 transition-transform" />
                            <p>sriacharis@gmail.com</p>
                        </a>
                    </div>
                </div>

                {/* Instagram Gallery */}
                <div className="lg:col-span-3 space-y-8">
                    <h4 className="text-[12px] tracking-[0.3em] font-extrabold uppercase text-gold text-center lg:text-left">@SRI_ACHARIS</h4>
                    <div className="grid grid-cols-2 gap-3 max-w-[200px] mx-auto lg:mx-0">
                        {images.map((img, i) => (
                            <div key={i} className="aspect-square overflow-hidden bg-white/5 rounded-lg group border border-white/10">
                                <img src={img} alt="IG" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Legal */}
            <div className="lux-container border-t border-white/10 mt-24 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] tracking-[0.3em] uppercase text-cream/40 font-bold">
                <p>&copy; {new Date().getFullYear()} SRI ACHARI'S</p>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-gold transition-colors">Privacy</a>
                    <a href="#" className="hover:text-gold transition-colors">Terms</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
