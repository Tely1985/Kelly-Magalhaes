import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { NavItem } from '../types';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const defaultNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Especialidades', href: '/#especialidades' },
  { label: 'Terapia Infantil', href: '/terapiainfantil' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Local', href: '/#local' },
];

const infantilNavItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Sobre Mim', href: '#sobre' },
  { label: 'Contatos', href: '#local' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isTerapiaInfantil = location.pathname === '/terapiainfantil';
  const navItems = isTerapiaInfantil ? infantilNavItems : defaultNavItems;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);

    if (href === '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href.startsWith('/#')) {
      const id = href.substring(2);
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    } else if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
        }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer group">
          <img src="/logo-triade.webp" alt="Tríade Logo" className="h-[72px] md:h-20 w-auto transition-transform group-hover:scale-105" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <nav className="flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-accent transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>
          <Button
            variant="primary"
            onClick={() => window.open('https://wa.me/5519996682190?text=Ol%C3%A1%2C%20Gostaria%20de%20agendar%20uma%20consulta%20Psic%C3%B3loga%20Particular', '_blank')}
            className="px-6 py-2.5 text-xs shadow-none hover:shadow-lg"
          >
            Agendar Consulta
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-primary hover:text-accent transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transform transition-transform duration-500 ease-in-out lg:hidden flex flex-col items-center justify-center space-y-8 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        style={{ top: '0', height: '100vh' }}
      >
        <button
          className="absolute top-6 right-6 p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>

        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavClick(item.href)}
            className="text-3xl font-serif font-medium text-primary hover:text-accent transition-colors"
          >
            {item.label}
          </button>
        ))}
        <div className="mt-8">
          <Button onClick={() => window.open('https://wa.me/5519996682190?text=Ol%C3%A1%2C%20Gostaria%20de%20agendar%20uma%20consulta%20Psic%C3%B3loga%20Particular', '_blank')}>
            Agendar Consulta
          </Button>
        </div>
      </div>
    </header>
  );
};