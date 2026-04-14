import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import Button from '../ui/Button';
import LoginModal from '../ui/LoginModal';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.properties'), path: '/properties' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const languages = [
    { code: 'en', name: 'EN' },
    { code: 'ar', name: 'AR' },
    { code: 'tr', name: 'TR' },
  ];

  const toggleLanguage = () => {
    const currentIndex = languages.findIndex(l => l.code === i18n.language);
    const nextIndex = (currentIndex + 1) % languages.length;
    i18n.changeLanguage(languages[nextIndex].code);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'py-4 premium-blur shadow-sm' : 'py-8 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-500">
            <span className="text-white font-serif text-xl font-bold -rotate-45 group-hover:rotate-0 transition-transform duration-500">H</span>
          </div>
          <span className={cn(
            "text-2xl font-serif font-bold tracking-tight transition-colors duration-300",
            !scrolled && location.pathname === '/' ? "text-white" : "text-charcoal dark:text-warm-white"
          )}>
            HORIZON <span className="text-gold">ESTATES</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium uppercase tracking-widest hover:text-gold transition-colors relative group',
                !scrolled && location.pathname === '/' ? "text-white/90" : "text-charcoal/80 dark:text-warm-white/80",
                location.pathname === link.path && 'text-gold'
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full",
                location.pathname === link.path && 'w-full'
              )} />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-full hover:bg-charcoal/5 dark:hover:bg-warm-white/5 transition-colors",
              !scrolled && location.pathname === '/' ? "text-white" : "text-charcoal dark:text-warm-white"
            )}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Button 
            onClick={() => setIsLoginOpen(true)}
            variant={!scrolled && location.pathname === '/' ? 'outline' : 'primary'} 
            size="sm" 
            className={cn(
              !scrolled && location.pathname === '/' && "border-white text-white hover:bg-white hover:text-charcoal"
            )}
          >
            <User size={18} className="mr-2" />
            {t('nav.login')}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2",
            !scrolled && location.pathname === '/' ? "text-white" : "text-charcoal dark:text-warm-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-warm-white dark:bg-charcoal border-t border-charcoal/10 dark:border-warm-white/10 md:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-lg font-medium uppercase tracking-widest hover:text-gold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-end pt-6 border-t border-charcoal/10 dark:border-warm-white/10">
                <button onClick={toggleTheme} className="p-2">
                  {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
                </button>
              </div>
              <Button className="w-full" onClick={() => { setIsOpen(false); setIsLoginOpen(true); }}>
                <User size={20} className="mr-2" />
                {t('nav.login')}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </nav>
  );
};

export default Navbar;
