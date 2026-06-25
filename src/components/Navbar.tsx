import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, Heart, User, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAdmin } from '../context/AdminContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const { settings } = useAdmin();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-stone-800 hover:text-amber-700 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={settings.logoUrl} alt={settings.storeName} className="h-10 w-auto" />
            <span className="hidden sm:block font-serif text-2xl font-bold text-stone-900 tracking-tight">
              {settings.storeName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm font-medium tracking-wide uppercase transition-colors ${
                  isActive(link.path) ? 'text-amber-700' : 'text-stone-600 hover:text-amber-700'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-700"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-stone-600 hover:text-amber-700 transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-stone-100 p-3"
                  >
                    <input
                      type="text"
                      placeholder="Search dresses..."
                      className="w-full px-4 py-2 border border-stone-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 text-sm"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/account?tab=wishlist"
              className="relative p-2 text-stone-600 hover:text-amber-700 transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Account Dropdown */}
            <div className="relative" ref={accountRef}>
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center p-2 text-stone-600 hover:text-amber-700 transition-colors"
                aria-label="Account"
              >
                <User size={20} />
                <ChevronDown size={14} className={`hidden sm:block ml-1 transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-stone-100 py-2"
                  >
                    <Link
                      to="/account"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 hover:text-amber-700"
                    >
                      My Account
                    </Link>
                    <Link
                      to="/account?tab=wishlist"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 hover:text-amber-700"
                    >
                      Wishlist ({wishlistCount})
                    </Link>
                    <Link
                      to="/account?tab=orders"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 hover:text-amber-700"
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 hover:text-amber-700 border-t border-stone-100 mt-1 pt-1"
                    >
                      Admin Panel
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/cart"
              className="relative p-2 text-stone-600 hover:text-amber-700 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map(link => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-lg font-medium ${
                    isActive(link.path) ? 'text-amber-700' : 'text-stone-700'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
                <Link to="/account?tab=wishlist" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-stone-600">
                  <Heart size={18} /> Wishlist ({wishlistCount})
                </Link>
                <Link to="/account" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-stone-600">
                  <User size={18} /> My Account
                </Link>
                <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-stone-600">
                  <User size={18} /> Admin Panel
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
