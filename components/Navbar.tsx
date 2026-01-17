'use client';

import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-slate-950/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-lg md:text-xl font-heading font-bold text-blue-500">
                SUPERMARIO E ROBERTO
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('servizi')}
                className="text-slate-200 hover:text-blue-500 transition-colors"
              >
                Servizi
              </button>
              <button
                onClick={() => scrollToSection('chi-siamo')}
                className="text-slate-200 hover:text-blue-500 transition-colors"
              >
                Chi Siamo
              </button>
              <button
                onClick={() => scrollToSection('contatti')}
                className="text-slate-200 hover:text-blue-500 transition-colors"
              >
                Dove Siamo
              </button>
              <a
                href="tel:+39010660244"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md transition-colors font-semibold"
              >
                <Phone size={18} />
                Chiama 010 660244
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-slate-200 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-700">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('servizi')}
                className="block w-full text-left text-slate-200 hover:text-blue-500 py-2 transition-colors"
              >
                Servizi
              </button>
              <button
                onClick={() => scrollToSection('chi-siamo')}
                className="block w-full text-left text-slate-200 hover:text-blue-500 py-2 transition-colors"
              >
                Chi Siamo
              </button>
              <button
                onClick={() => scrollToSection('contatti')}
                className="block w-full text-left text-slate-200 hover:text-blue-500 py-2 transition-colors"
              >
                Dove Siamo
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
