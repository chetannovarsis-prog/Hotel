import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Events', path: '/events' },
    { name: 'Dining', path: '/dining' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled || !isHome ? 'bg-secondary/95 shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo */}
          <Link to="/" className="flex min-w-0 flex-1 flex-col pr-2">
            <span className={`block text-[15px] sm:text-2xl font-luxury font-bold tracking-[0.12em] sm:tracking-widest leading-none ${isScrolled || !isHome ? 'text-accent' : 'text-white'}`}>
              HOTEL GREEN
            </span>
            <span className={`hidden sm:block text-[10px] tracking-[0.26em] uppercase ml-1 whitespace-nowrap ${isScrolled || !isHome ? 'text-primary' : 'text-primary/90'}`}>
              Events & Luxury Stay
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary ${
                  isScrolled || !isHome ? 'text-accent' : 'text-white'
                } ${location.pathname === link.path ? 'text-primary' : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-luxury rounded-sm">
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center shrink-0 ml-auto">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={`relative z-[60] inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border backdrop-blur-sm transition-all ${
                isScrolled || !isHome
                  ? 'border-black/5 bg-white/85 text-accent shadow-[0_8px_20px_rgba(17,17,17,0.08)]'
                  : 'border-white/20 bg-white/10 text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)]'
              }`}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary border-b shadow-xl absolute w-full left-0 top-full z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-accent font-medium uppercase tracking-wider hover:bg-primary/10 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-primary text-white py-4 font-bold uppercase tracking-widest"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
