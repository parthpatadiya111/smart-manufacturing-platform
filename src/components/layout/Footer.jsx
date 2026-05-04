import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, Factory, ChevronRight,
  Layers, Building2, HeadphonesIcon
} from 'lucide-react';

const SocialIcon = ({ type }) => {
  const paths = {
    facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    twitter: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>,
    instagram: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>,
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[type]}
    </svg>
  );
};

const dropdownData = [
  {
    id: 'quick-links',
    icon: Layers,
    title: 'Quick Links',
    type: 'links',
    items: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'Products', path: '/products' },
      { name: 'Our Process', path: '/process' },
      { name: 'Infrastructure', path: '/infrastructure' },
      { name: 'Quality', path: '/quality' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
  {
    id: 'products',
    icon: Building2,
    title: 'Our Products',
    type: 'links',
    items: [
      { name: 'Steel Pipes', path: '/products' },
      { name: 'CNC Machined Gears', path: '/products' },
      { name: 'Plastic Components', path: '/products' },
      { name: 'Automotive Shafts', path: '/products' },
      { name: 'Sheet Metal Parts', path: '/products' },
      { name: 'Custom Fabrication', path: '/products' },
    ],
  },
  {
    id: 'contact',
    icon: HeadphonesIcon,
    title: 'Contact Us',
    type: 'contact',
    items: [],
  },
];

const Footer = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (openDropdown && contentRef.current) {
      // Small delay to allow the CSS height transition to expand enough so scrollIntoView anchors correctly to the bottom
      const timeoutId = setTimeout(() => {
        contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 150);
      return () => clearTimeout(timeoutId);
    }
  }, [openDropdown]);

  const handleToggle = (id) => {
    setOpenDropdown(prev => prev === id ? null : id);
  };

  const activeDropdown = dropdownData.find(d => d.id === openDropdown);

  return (
    <footer className="bg-secondary text-white">

      {/* ═══ Top — Logo + Description + Socials + Address ═══ */}
      <div className="max-w-3xl mx-auto px-4 pt-10 pb-6 text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="p-2 bg-primary rounded-xl shadow-lg border border-white/10 group-hover:bg-primary/90 transition-all duration-300">
            <Factory size={22} className="!text-white" />
          </div>
          <span className="text-xl font-heading font-bold tracking-wide text-white">
            INDUS<span className="text-primary-light">TECH</span>
          </span>
        </Link>

        <p className="text-gray-300 text-xs leading-relaxed max-w-md mx-auto mb-5">
          Your trusted partner for precision manufacturing, CNC machining, and industrial solutions. Based in Ahmedabad, Gujarat.
        </p>

        <ul className="uiverse-socials mb-6 mt-4">
          {[
            { type: 'mail', icon: <Mail size={15} />, href: 'mailto:sales@industech.example.com' },
            { type: 'phone', icon: <Phone size={15} />, href: 'tel:+919876543210' },
            { type: 'map', icon: <MapPin size={15} />, href: 'https://maps.google.com/?q=Phase-IV,+GIDC+Vatva,+Ahmedabad' },
            { type: 'facebook', icon: <SocialIcon type="facebook" />, href: 'https://www.facebook.com/' },
            { type: 'linkedin', icon: <SocialIcon type="linkedin" />, href: 'https://www.linkedin.com/' },
            { type: 'instagram', icon: <SocialIcon type="instagram" />, href: 'https://www.instagram.com/' },
          ].map((item, i) => (
            <li key={i} className="icon-content">
              <a href={item.href} target={item.href.startsWith('http') ? "_blank" : undefined} rel="noopener noreferrer" data-social={item.type} aria-label={item.type}>
                <div className="filled"></div>
                {item.icon}
              </a>
              <div className="tooltip">{item.type}</div>
            </li>
          ))}
        </ul>

      </div>

      {/* ═══ Dropdown Cards — Full Width, No Side Gaps ═══ */}
      <div className="w-full px-0">
        <div className="grid grid-cols-3 gap-0">
          {dropdownData.map((dropdown) => (
            <button
              key={dropdown.id}
              onClick={() => handleToggle(dropdown.id)}
              onMouseEnter={() => setOpenDropdown(dropdown.id)}
              className={`flex items-center justify-center gap-2.5 px-4 py-3 border-t border-white/20 transition-all duration-300 cursor-pointer group
                ${openDropdown === dropdown.id
                  ? 'bg-primary-light/15'
                  : 'bg-white/5 hover:bg-white/10'
                }`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300
                ${openDropdown === dropdown.id
                  ? 'bg-primary-light/25 text-primary-light'
                  : 'bg-white/10 text-gray-300 group-hover:text-primary-light'
                }`}
              >
                <dropdown.icon size={14} />
              </div>
              <span className={`text-xs font-semibold transition-colors duration-300
                ${openDropdown === dropdown.id ? 'text-primary-light' : 'text-white'}`}
              >
                {dropdown.title}
              </span>
              <ChevronRight
                size={14}
                className={`transition-transform duration-300 shrink-0
                  ${openDropdown === dropdown.id
                    ? 'rotate-90 text-primary-light'
                    : 'text-gray-400 group-hover:text-gray-300'
                  }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* ═══ Expanded Content (below cards) ═══ */}
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: openDropdown ? '400px' : '0px',
          opacity: openDropdown ? 1 : 0,
        }}
      >
        <div className="px-6 py-5">
          <div className="max-w-4xl mx-auto">
            {activeDropdown?.type === 'links' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-2">
                {activeDropdown.items.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="text-gray-300 hover:text-white text-xs transition-colors flex items-center gap-1.5 group py-1"
                  >
                    <ChevronRight size={10} className="text-primary-light group-hover:translate-x-0.5 transition-transform" />
                    {item.name}
                  </Link>
                ))}
              </div>
            )}

            {activeDropdown?.type === 'contact' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="text-primary-light shrink-0 mt-0.5" size={15} />
                  <span className="text-gray-300 text-xs leading-relaxed">
                    Phase-IV, GIDC Vatva,<br />Ahmedabad, Gujarat, India
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="text-primary-light shrink-0" size={15} />
                  <a href="tel:+919876543210" className="text-gray-300 hover:text-white text-xs transition-colors">
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="text-primary-light shrink-0" size={15} />
                  <a href="mailto:sales@industech.example.com" className="text-gray-300 hover:text-white text-xs transition-colors">
                    sales@industech.example.com
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ═══ Copyright ═══ */}
      <div className="border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-gray-400 text-[11px]">
            &copy; {new Date().getFullYear()} INDUS TECH PVT. LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-4 text-[11px]">
            <Link to="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
