import React, { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

const Header: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const { t, language, toggleLanguage } = useLanguage();

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastY.current);
      
      setScrolled(y > 50);

      if (y <= 0) {
        setHidden(false);
      } else if (delta > 5) {
        setHidden(y > lastY.current);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#inicio' },
    { name: t.nav.about, href: '#informacion' },
    { name: t.nav.services, href: '#servicios' },
    { name: t.nav.contact, href: '#contacto' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      hidden ? '-translate-y-full' : 'translate-y-0'
    } ${
      scrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="small" className={`${scrolled ? '' : 'text-white'}`} light={!scrolled} />
            <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              PixelCraft Studio
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-500 relative group ${
                  scrolled ? 'text-gray-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full ${
                  scrolled ? '' : 'bg-white'
                }`} />
              </a>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                scrolled 
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Globe size={16} />
              <span className="uppercase">{language}</span>
            </button>

            <a 
              href="#contacto"
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 ${
                scrolled 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20' 
                  : 'bg-white text-blue-900 hover:bg-blue-50'
              }`}
            >
              {t.nav.startProject}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
