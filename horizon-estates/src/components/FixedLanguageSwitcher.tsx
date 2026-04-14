import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const FixedLanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇦🇪' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  ];

  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
    // Force RTL/LTR based on language
    document.dir = code === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <div className="fixed bottom-24 right-6 z-[60] flex flex-col items-end gap-2">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-white dark:bg-charcoal border border-charcoal/10 dark:border-warm-white/10 shadow-2xl rounded-sm overflow-hidden mb-2 min-w-[140px]"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-gold/10",
                  i18n.language === lang.code ? "text-gold font-bold bg-gold/5" : "text-charcoal dark:text-warm-white"
                )}
              >
                <span>{lang.name}</span>
                <span className="text-lg">{lang.flag}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-charcoal dark:bg-warm-white text-warm-white dark:text-charcoal rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform group relative"
      >
        <Globe size={20} className={cn("transition-transform duration-500", isOpen ? "rotate-180" : "rotate-0")} />
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold rounded-full flex items-center justify-center border-2 border-white dark:border-charcoal">
          <span className="text-[10px] font-bold text-white uppercase">{i18n.language}</span>
        </div>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-2 py-1 bg-charcoal text-white text-[10px] uppercase tracking-widest rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Change Language
        </span>
      </button>
    </div>
  );
};

export default FixedLanguageSwitcher;
