import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ChevronRight, Search, Heart, ShoppingBag, Sparkles, Phone } from 'lucide-react';
import { productCategories } from '../data/products';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const {
    wishlist,
    cartCount,
    setStoreCategoryFilter,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen
  } = useStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId, filterName = null) => {
    if (filterName) setStoreCategoryFilter(filterName);
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: 'easeOut' } },
    exit: { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.16, ease: 'easeIn' } }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Subtle Top Luxury Announcement Strip */}
      {!scrolled && (
        <div className="bg-gradient-to-r from-[#351018] via-[#52121D] to-[#351018] border-b border-[#D8BE86]/20 text-[#D8BE86] text-[9px] sm:text-[10px] tracking-[0.32em] uppercase font-semibold py-1.5 text-center px-4">
          Complimentary Insured Express Shipping • Handwoven Pure Silk & Antique Gold Zari
        </div>
      )}

      {/* Main Frosted Glass Navbar */}
      <nav
        className={`transition-all duration-300 border-b border-[#D8BE86]/20 text-ivory transform-gpu ${
          scrolled
            ? 'bg-[#140F0E]/88 backdrop-blur-md py-3 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'bg-[#171312]/78 backdrop-blur-md py-4'
        }`}
      >
        <div className="lux-container flex items-center justify-between gap-4">
          {/* Left Side: Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 flex-1">
            <Link
              to="/"
              className={`relative text-[11px] tracking-[0.22em] font-body font-semibold transition-colors uppercase group ${
                location.pathname === '/' ? 'text-[#D8BE86]' : 'text-ivory/85 hover:text-[#D8BE86]'
              }`}
            >
              Home
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#D8BE86] transition-all duration-300 group-hover:w-full" />
            </Link>

            {/* Collections Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                onClick={() => navigate('/collections')}
                className={`relative flex items-center gap-1.5 text-[11px] tracking-[0.22em] font-body font-semibold transition-colors uppercase outline-none group cursor-pointer ${
                  location.pathname.startsWith('/collections') ? 'text-[#D8BE86]' : 'text-ivory/85 hover:text-[#D8BE86]'
                }`}
              >
                Collections
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-[#D8BE86]' : ''}`}
                />
                <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#D8BE86] transition-all duration-300 group-hover:w-full" />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-full left-0 mt-4 w-[340px] glass-panel rounded-2xl overflow-hidden p-2.5"
                  >
                    <div className="px-3 py-2 mb-1 border-b border-[#D8BE86]/15 flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D8BE86]">
                        Curated Weaves
                      </span>
                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          navigate('/collections');
                        }}
                        className="text-[9px] uppercase tracking-widest text-ivory/65 hover:text-[#D8BE86] cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    {productCategories.map((cat, i) => (
                      <button
                        key={cat.id || i}
                        onClick={() => {
                          setIsDropdownOpen(false);
                          navigate(`/collections/${cat.id}`);
                        }}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#52121D]/45 border border-transparent hover:border-[#D8BE86]/25 transition-all text-left group cursor-pointer"
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-10 h-10 rounded-lg object-cover border border-[#D8BE86]/25 shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="block text-[11px] font-bold tracking-[0.18em] text-ivory group-hover:text-[#D8BE86] uppercase">
                            {cat.name}
                          </span>
                          <span className="block text-[10px] text-ivory/50 truncate">
                            {cat.description}
                          </span>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => scrollToSection('lookbook')}
              className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-[#D8BE86] transition-colors uppercase group cursor-pointer"
            >
              Lookbook
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#D8BE86] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              onClick={() => scrollToSection('store', 'All')}
              className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-[#D8BE86] transition-colors uppercase group cursor-pointer"
            >
              Boutique
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#D8BE86] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              onClick={() => scrollToSection('store', 'Bridal')}
              className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-[#D8BE86] transition-colors uppercase group cursor-pointer"
            >
              Bridal
              <span className="absolute -bottom-1.5 left-0 w-0 h-[1.5px] bg-[#D8BE86] transition-all duration-300 group-hover:w-full" />
            </button>
          </div>

          {/* Center Brand Logo */}
          <div className="flex-1 lg:flex-none flex justify-start lg:justify-center">
            <Link to="/" className="flex flex-col items-start lg:items-center group">
              <span className="text-lg sm:text-xl md:text-2xl font-heading font-bold tracking-[0.24em] text-ivory uppercase leading-none">
                Sri Achari <span className="text-[#D8BE86] italic font-light">Silks</span>
              </span>
              <span className="text-[8px] tracking-[0.38em] text-[#D8BE86]/80 uppercase mt-1 hidden sm:flex items-center gap-1.5">
                <Sparkles size={8} />
                The Art of Timeless Silk
              </span>
            </Link>
          </div>

          {/* Right Side: Glassmorphic Action Pills */}
          <div className="flex-1 flex justify-end items-center gap-2.5 sm:gap-3">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="glass-pill px-3 py-2 rounded-full text-ivory/85 hover:text-[#D8BE86] hover:border-[#D8BE86] transition-all flex items-center gap-2 cursor-pointer"
              aria-label="Search sarees"
              title="Search"
            >
              <Search size={16} />
              <span className="hidden xl:inline text-[10px] tracking-[0.2em] uppercase font-semibold">Search</span>
            </button>

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative glass-pill p-2.5 rounded-full text-ivory/85 hover:text-[#D8BE86] hover:border-[#D8BE86] transition-all cursor-pointer"
              aria-label="Open wishlist"
              title="Wishlist"
            >
              <Heart size={16} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-maroon border border-[#D8BE86] text-[9px] font-bold text-ivory flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative glass-pill px-3 py-2 rounded-full text-ivory/85 hover:text-[#D8BE86] hover:border-[#D8BE86] transition-all flex items-center gap-2 cursor-pointer"
              aria-label="Open cart"
              title="Bag"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline text-[10px] tracking-[0.2em] uppercase font-semibold">Bag</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#D8BE86] text-[9px] font-bold text-charcoal flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="glass-pill p-2.5 rounded-full text-[#D8BE86] focus:outline-none cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Pro Full-Height Mobile Glassmorphic Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 z-[65] bg-charcoal/80 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#140F0E]/92 backdrop-blur-xl border-l border-[#D8BE86]/25 h-full flex flex-col text-ivory shadow-[0_0_80px_rgba(0,0,0,0.85)]"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 bg-gradient-to-r from-[#351018]/85 via-[#52121D]/70 to-transparent border-b border-[#D8BE86]/20 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.35em] text-[#D8BE86] font-bold block">
                    The Art of Timeless Silk
                  </span>
                  <span className="font-heading text-xl text-ivory tracking-[0.18em] uppercase font-bold">
                    Sri Achari <span className="text-[#D8BE86] italic font-light">Silks</span>
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="glass-pill p-2 rounded-full text-ivory/80 hover:text-[#D8BE86] cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsSearchOpen(true);
                    }}
                    className="glass-card py-3 rounded-xl flex flex-col items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-ivory/85 hover:text-[#D8BE86] cursor-pointer"
                  >
                    <Search size={16} className="text-[#D8BE86]" />
                    <span>Search</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsWishlistOpen(true);
                    }}
                    className="glass-card py-3 rounded-xl flex flex-col items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-ivory/85 hover:text-[#D8BE86] cursor-pointer"
                  >
                    <Heart size={16} className="text-[#D8BE86]" />
                    <span>Wishlist ({wishlist.length})</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="glass-card py-3 rounded-xl flex flex-col items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-ivory/85 hover:text-[#D8BE86] cursor-pointer"
                  >
                    <ShoppingBag size={16} className="text-[#D8BE86]" />
                    <span>Bag ({cartCount})</span>
                  </button>
                </div>

                {/* Primary Navigation */}
                <div className="space-y-2">
                  <span className="text-[10px] tracking-[0.35em] font-bold text-[#D8BE86] uppercase block mb-2">
                    Explore
                  </span>
                  {[
                    { label: 'Home', action: () => { setIsMobileMenuOpen(false); navigate('/'); } },
                    { label: 'All Collections', action: () => { setIsMobileMenuOpen(false); navigate('/collections'); } },
                    { label: 'The Silk Chronicle', action: () => scrollToSection('lookbook') },
                    { label: 'Boutique Store', action: () => scrollToSection('store', 'All') },
                    { label: 'Bridal Collection', action: () => scrollToSection('store', 'Bridal') }
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={item.action}
                      className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl glass-card hover:border-[#D8BE86]/50 text-left group cursor-pointer"
                    >
                      <span className="font-heading text-lg tracking-wider text-ivory group-hover:text-[#D8BE86] uppercase">
                        {item.label}
                      </span>
                      <ChevronRight size={16} className="text-[#D8BE86]/70 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>

                {/* Shop By Weave */}
                <div className="space-y-3">
                  <span className="text-[10px] tracking-[0.35em] font-bold text-[#D8BE86] uppercase block">
                    By Heritage Weave
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {productCategories.map((cat, i) => (
                      <button
                        key={cat.id || i}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          navigate(`/collections/${cat.id}`);
                        }}
                        className="flex items-center gap-2.5 p-2 rounded-xl glass-card hover:border-[#D8BE86]/50 text-left cursor-pointer"
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-9 h-9 rounded-lg object-cover border border-[#D8BE86]/25 shrink-0"
                        />
                        <span className="text-[11px] font-bold tracking-wider text-ivory/90 uppercase truncate">
                          {cat.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-5 border-t border-[#D8BE86]/20 bg-[#1A1413]/90 flex items-center justify-between text-xs">
                <a
                  href="tel:+919121397095"
                  className="inline-flex items-center gap-2 text-[#D8BE86] font-semibold tracking-wider"
                >
                  <Phone size={14} />
                  <span>+91 91213 97095</span>
                </a>
                <span className="text-[9px] uppercase tracking-widest text-ivory/45">
                  Dharmavaram
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
