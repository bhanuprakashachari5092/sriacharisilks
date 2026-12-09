import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search, Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { productCategories } from '../data/products';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = sessionStorage.getItem('adminAuthenticated') === 'true';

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

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.35, ease: 'easeInOut' } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.25, ease: 'easeInOut' } }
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

            {location.pathname !== '/' && (
              <div className="hidden md:flex ml-1">
                {!isAdmin ? (
                  <Link
                    to="/admin/login"
                    className="px-4 py-2 glass-pill text-[#D8BE86] text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#D8BE86] hover:text-charcoal transition-all duration-300"
                  >
                    Admin
                  </Link>
                ) : (
                  <Link
                    to="/admin/dashboard"
                    className="px-4 py-2 bg-maroon border border-[#D8BE86]/50 text-[#D8BE86] text-[10px] font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#D8BE86] hover:text-charcoal transition-all duration-300"
                  >
                    Dashboard
                  </Link>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="glass-pill p-2 rounded-full text-[#D8BE86] focus:outline-none cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Glassmorphic Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="lg:hidden bg-[#171312]/95 backdrop-blur-2xl border-t border-[#D8BE86]/20 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-[#D8BE86]"
                >
                  Home
                </Link>
                <Link
                  to="/collections"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-[#D8BE86]"
                >
                  All Collections
                </Link>
                <button
                  onClick={() => scrollToSection('lookbook')}
                  className="text-left text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-[#D8BE86]"
                >
                  The Silk Chronicle
                </button>
                <button
                  onClick={() => scrollToSection('store', 'All')}
                  className="text-left text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-[#D8BE86]"
                >
                  Boutique Store
                </button>
                <button
                  onClick={() => scrollToSection('store', 'Bridal')}
                  className="text-left text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-[#D8BE86]"
                >
                  Bridal Collection
                </button>

                <div className="flex flex-col gap-3 pt-1">
                  <span className="text-[10px] tracking-[0.3em] font-bold text-[#D8BE86] uppercase">By Weave</span>
                  <div className="flex flex-wrap gap-2">
                    {productCategories.map((cat, i) => (
                      <button
                        key={cat.id || i}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          navigate(`/collections/${cat.id}`);
                        }}
                        className="glass-pill px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider text-ivory/85 uppercase hover:border-[#D8BE86] hover:text-[#D8BE86] transition-colors"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {location.pathname !== '/' && (
                  <div className="pt-3 border-t border-gold/15">
                    {!isAdmin ? (
                      <Link
                        to="/admin/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="inline-block px-6 py-3 bg-maroon border border-[#D8BE86]/40 text-ivory text-xs font-bold tracking-[0.2em] uppercase rounded-xl w-full text-center hover:bg-[#D8BE86] hover:text-charcoal transition-colors"
                      >
                        Admin Login
                      </Link>
                    ) : (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="inline-block px-6 py-3 bg-[#D8BE86] text-charcoal text-xs font-bold tracking-[0.2em] uppercase rounded-xl w-full text-center hover:bg-ivory transition-colors"
                      >
                        Dashboard
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
