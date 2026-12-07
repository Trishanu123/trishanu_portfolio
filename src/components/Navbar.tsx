import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Awards', path: '/achievements' },
  { name: 'Impact', path: '/impact' },
  { name: 'CV', path: '/cv' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes (e.g. via the logo link).
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled || isOpen ? 'bg-ink/95 backdrop-blur border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Trishanu Roy, home">
          <span
            aria-hidden="true"
            className="grid place-items-center w-9 h-9 rounded-md bg-gold text-ink font-display font-extrabold text-sm"
          >
            TR
          </span>
          <span className="font-display font-bold text-silk text-lg group-hover:text-gold transition-colors">
            Trishanu Roy
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActive(link.path) ? 'page' : undefined}
              className={`text-[15px] font-medium transition-colors ${
                isActive(link.path) ? 'text-gold' : 'text-muted hover:text-silk'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            aria-current={isActive('/contact') ? 'page' : undefined}
            className="px-4 py-2 rounded-md bg-gold text-ink text-[15px] font-semibold hover:bg-silk transition-colors"
          >
            Contact me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="lg:hidden text-silk p-2 -mr-2"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-line"
          >
            <div className="flex flex-col px-6 py-4">
              {[...navLinks, { name: 'Contact', path: '/contact' }].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  className={`py-3 text-lg font-medium border-b border-line/60 last:border-0 ${
                    isActive(link.path) ? 'text-gold' : 'text-silk'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
