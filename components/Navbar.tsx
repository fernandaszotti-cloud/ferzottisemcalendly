import React, { useState, useEffect } from 'react';
import { BRAND_NAME, NAV_LINKS } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`hidden md:block fixed w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center md:justify-between items-center">
          {/* Logo - Hidden on Mobile, Left on Desktop */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="font-serif text-lg md:text-2xl text-brand-800 tracking-wide font-medium">
              {BRAND_NAME}
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-600 hover:text-brand-600 font-medium transition-colors text-sm uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
            <Button variant="primary" href="#agendamento" className="!px-6 !py-2 !text-sm !shadow-none">
              1ª Sessão Grátis
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;