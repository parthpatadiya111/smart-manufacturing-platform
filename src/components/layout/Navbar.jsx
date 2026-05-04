import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Factory } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Process', path: '/process' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Quality', path: '/quality' },
    { name: 'Clients', path: '/clients' },
    { name: 'FAQ', path: '/faq' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav
      id="main-navbar"
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${scrolled
        ? 'bg-white shadow-lg py-2'
        : isHome 
          ? 'bg-transparent py-4' 
          : 'bg-white py-3'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="p-2 bg-primary rounded-xl group-hover:bg-primary/90 shadow-md transition-all duration-300">
              <Factory size={24} className="!text-white" />
            </div>
            <span className={`text-xl font-heading font-bold tracking-wide transition-colors duration-300 ${
              scrolled || !isHome ? 'text-secondary' : 'text-white'
            }`}>
              INDUS<span className="text-primary group-hover:text-primary-dark transition-colors duration-300">TECH</span>
            </span>
          </Link>
 
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300
                  ${location.pathname === link.path
                    ? 'text-primary bg-primary/10 font-semibold'
                    : scrolled || !isHome 
                      ? 'text-text-secondary hover:text-primary hover:bg-primary/5' 
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 btn-industrial-orange text-sm !py-2.5 !px-5 flex items-center gap-2"
              id="nav-request-quote"
            >
              Request Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-industrial-orange text-xs !py-2 !px-4"
            >
              Quote
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none p-2 rounded-lg transition-colors ${
                scrolled || !isHome ? 'text-text-secondary hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-white border-t border-border shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${location.pathname === link.path
                    ? 'text-primary bg-primary/10 font-semibold'
                    : 'text-text-secondary hover:text-primary hover:bg-gray-50'
                  }
                `}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block w-full text-center mt-3 btn-industrial-orange text-sm"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
