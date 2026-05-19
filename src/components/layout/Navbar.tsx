import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Hammer } from 'lucide-react';
import { APP_NAME, PHONE_NUMBER } from '../../constants';
import { cn } from '../../lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed w-full z-50 transition-all duration-500 py-6',
        scrolled ? 'bg-white border-b border-brand-border py-4 shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-baseline space-x-1.5">
            <span className={cn(
              "font-sans text-2xl tracking-tighter uppercase font-black transition-colors",
              scrolled ? "text-brand-charcoal" : "text-brand-charcoal"
            )}>
              Atlas
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gold">
              Building & Landscaping
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:text-brand-gold',
                  location.pathname === link.path ? 'text-brand-gold' : scrolled ? 'text-[#666]' : 'text-brand-charcoal'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/quote"
              className="bg-brand-forest text-white px-8 py-3.5 rounded-none font-bold uppercase text-[11px] tracking-widest hover:bg-brand-charcoal transition-all shadow-xl"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2",
                scrolled ? "text-white" : "text-brand-charcoal"
              )}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden bg-brand-charcoal overflow-hidden"
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-white text-lg font-medium border-b border-white/5"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/quote"
            onClick={() => setIsOpen(false)}
            className="block w-full bg-brand-gold text-brand-charcoal text-center py-4 font-bold uppercase tracking-widest mt-4"
          >
            Get Free Quote
          </Link>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center justify-center space-x-2 text-white/60 py-4"
          >
            <Phone size={18} />
            <span>{PHONE_NUMBER}</span>
          </a>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
