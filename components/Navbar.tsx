import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Facebook } from 'lucide-react';
import { NAV_LINKS, FACEBOOK_URL, CLUB_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-3 group" onClick={closeMenu}>
          <div className="relative w-10 h-10 md:w-12 md:h-12">
             {/* Using placeholder logic for logo if missing, but path is set as requested */}
             <img 
               src="/public/logo.png" 
               alt="Olimpia Sztum Logo" 
               className="w-full h-full object-contain transition-transform group-hover:scale-110"
               onError={(e) => {
                 (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100x100?text=Olimpia';
               }}
             />
          </div>
          <span className={`font-bold text-lg md:text-xl tracking-tight uppercase ${scrolled ? 'text-slate-900' : 'text-slate-800'}`}>
            {CLUB_NAME}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  isActive 
                    ? 'bg-olimpia-blue text-white' 
                    : 'text-slate-600 hover:text-olimpia-blue hover:bg-olimpia-light'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a 
            href={FACEBOOK_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="ml-4 p-2 text-slate-500 hover:text-[#1877F2] transition-colors"
            aria-label="Facebook"
          >
            <Facebook size={24} />
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-800"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden fixed inset-0 z-40 bg-white transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } pt-24 px-6`}
      >
        <div className="flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `text-xl font-bold border-b border-gray-100 pb-3 ${
                  isActive ? 'text-olimpia-blue' : 'text-slate-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a 
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#1877F2] font-bold mt-4"
          >
            <Facebook size={24} />
            Znajdź nas na Facebooku
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;