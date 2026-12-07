import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Search, Heart, ShoppingBag } from 'lucide-react';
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
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToStoreWithFilter = (filterName) => {
    setStoreCategoryFilter(filterName);
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    } else {
      document.getElementById('store')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: 'easeIn' } }
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.35, ease: 'easeInOut' } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.25, ease: 'easeInOut' } }
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 border-b border-gold/20 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md py-3.5 shadow-2xl'
          : 'bg-charcoal/90 backdrop-blur-md py-4'
      } text-ivory`}
    >
      <div className="lux-container flex items-center justify-between gap-4">
        {/* Left Side: Desktop Links */}
        <div className="hidden lg:flex items-center gap-7 flex-1">
          <Link
            to="/"
            className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-gold transition-colors uppercase group"
          >
            Home
            <span className="absolute -bottom-1.5 right-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>

          {/* Collections Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button
              onClick={() => navigate('/collections')}
              className="relative flex items-center gap-1.5 text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-gold transition-colors uppercase outline-none group"
            >
              Collections{' '}
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-gold' : ''}`}
              />
              <span className="absolute -bottom-1.5 right-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-full left-0 mt-4 w-56 bg-[#1F1817] rounded-xl shadow-2xl border border-gold/25 overflow-hidden py-2"
                >
                  {productCategories.map((cat, i) => (
                    <button
                      key={cat.id || i}
                      onClick={() => {
                        setIsDropdownOpen(false);
                        navigate(`/collections/${cat.id}`);
                      }}
                      className="block w-full text-left px-6 py-3 text-[10px] font-body font-semibold tracking-[0.2em] text-ivory/75 hover:text-gold hover:bg-burgundy/60 transition-colors uppercase"
                    >
                      {cat.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => scrollToStoreWithFilter('All')}
            className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-gold transition-colors uppercase group"
          >
            New Arrivals
            <span className="absolute -bottom-1.5 right-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </button>

          <button
            onClick={() => scrollToStoreWithFilter('Bridal')}
            className="relative text-[11px] tracking-[0.22em] font-body font-semibold text-ivory/85 hover:text-gold transition-colors uppercase group"
          >
            Bridal
            <span className="absolute -bottom-1.5 right-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </button>
        </div>

        {/* Center: Brand Logo */}
        <div className="flex-1 lg:flex-none flex justify-start lg:justify-center">
          <Link to="/" className="flex flex-col items-start lg:items-center">
            <span className="text-lg sm:text-xl md:text-2xl font-heading font-bold tracking-[0.22em] text-ivory uppercase leading-none">
              Sri Achari <span className="text-gold">Silks</span>
            </span>
            <span className="text-[8px] tracking-[0.38em] text-gold/80 uppercase mt-1 hidden sm:block">
              The Art of Timeless Silk
            </span>
          </Link>
        </div>

        {/* Right Side: Search, Wishlist, Cart, Admin, Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-3 sm:gap-5">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
            aria-label="Search sarees"
            title="Search"
          >
            <Search size={18} />
            <span className="hidden xl:inline text-[10px] tracking-[0.2em] uppercase font-semibold">Search</span>
          </button>

          <button
            onClick={() => setIsWishlistOpen(true)}
            className="relative p-2 text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
            aria-label="Open wishlist"
            title="Wishlist"
          >
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-maroon border border-gold text-[9px] font-bold text-ivory flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
            aria-label="Open cart"
            title="Cart"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-gold text-[9px] font-bold text-charcoal flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {location.pathname !== '/' && (
            <div className="hidden md:flex ml-1">
              {!isAdmin ? (
                <Link
                  to="/admin/login"
                  className="px-4 py-2 border border-gold/40 text-gold text-[10px] font-bold tracking-[0.2em] uppercase rounded hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  Admin
                </Link>
              ) : (
                <Link
                  to="/admin/dashboard"
                  className="px-4 py-2 bg-maroon border border-gold/50 text-gold text-[10px] font-bold tracking-[0.2em] uppercase rounded hover:bg-gold hover:text-charcoal transition-all duration-300"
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
              className="text-gold focus:outline-none p-1.5"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden bg-[#1B1514] border-b border-gold/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-gold transition-colors"
              >
                Home
              </Link>
              <Link
                to="/collections"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-gold transition-colors"
              >
                Collections
              </Link>
              <button
                onClick={() => scrollToStoreWithFilter('All')}
                className="text-left text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-gold transition-colors"
              >
                New Arrivals
              </button>
              <button
                onClick={() => scrollToStoreWithFilter('Bridal')}
                className="text-left text-sm tracking-[0.2em] font-heading font-bold text-ivory uppercase border-b border-gold/10 pb-3 hover:text-gold transition-colors"
              >
                Bridal
              </button>

              <div className="flex flex-col gap-3">
                <span className="text-xs tracking-[0.25em] font-bold text-gold uppercase">By Weave</span>
                <div className="flex flex-wrap gap-2">
                  {productCategories.map((cat, i) => (
                    <button
                      key={cat.id || i}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate(`/collections/${cat.id}`);
                      }}
                      className="px-3 py-1.5 rounded border border-gold/25 text-[11px] font-semibold tracking-wider text-ivory/80 uppercase hover:border-gold hover:text-gold transition-colors"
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
                      className="inline-block px-6 py-3 bg-maroon border border-gold/40 text-ivory text-xs font-bold tracking-[0.2em] uppercase rounded-md w-full text-center hover:bg-gold hover:text-charcoal transition-colors"
                    >
                      Admin Login
                    </Link>
                  ) : (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="inline-block px-6 py-3 bg-gold text-charcoal text-xs font-bold tracking-[0.2em] uppercase rounded-md w-full text-center hover:bg-ivory transition-colors"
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
  );
};

export default Navbar;
