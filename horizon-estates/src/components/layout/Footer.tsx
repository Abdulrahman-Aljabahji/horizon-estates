import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, Linkedin, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

const NewsletterForm = () => {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 text-gold bg-gold/10 p-4 border border-gold/20"
      >
        <CheckCircle2 size={20} />
        <span className="text-sm font-medium">Thank you for subscribing!</span>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        required
        className="bg-warm-white/5 border border-warm-white/10 px-4 py-3 text-sm w-full focus:outline-none focus:border-gold transition-colors"
      />
      <button 
        type="submit"
        disabled={status === 'loading'}
        className="bg-gold px-6 py-3 hover:bg-gold/90 transition-colors disabled:opacity-50"
      >
        {status === 'loading' ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Mail size={18} />}
      </button>
    </form>
  );
};

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-charcoal text-warm-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold flex items-center justify-center">
                <span className="text-white font-serif text-lg font-bold">H</span>
              </div>
              <span className="text-xl font-serif font-bold tracking-tight">
                HORIZON <span className="text-gold">ESTATES</span>
              </span>
            </Link>
            <p className="text-warm-white/60 text-sm leading-relaxed max-w-xs">
              Curating the world's most exceptional properties since 1998. Our commitment to excellence defines every horizon we reach.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-warm-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-8 uppercase tracking-widest text-gold">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm text-warm-white/70 hover:text-gold transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/properties" className="text-sm text-warm-white/70 hover:text-gold transition-colors">{t('nav.properties')}</Link></li>
              <li><Link to="/about" className="text-sm text-warm-white/70 hover:text-gold transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="text-sm text-warm-white/70 hover:text-gold transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg mb-8 uppercase tracking-widest text-gold">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <span className="text-sm text-warm-white/70">124 Luxury Way, Emirates Hills<br />Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-gold shrink-0" />
                <span className="text-sm text-warm-white/70">+971 4 123 4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-gold shrink-0" />
                <span className="text-sm text-warm-white/70">contact@horizonestates.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg mb-8 uppercase tracking-widest text-gold">Newsletter</h4>
            <p className="text-sm text-warm-white/70 mb-6">Subscribe to receive exclusive property listings and market insights.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="pt-10 border-t border-warm-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-warm-white/40">
            © {new Date().getFullYear()} Horizon Estates. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-xs text-warm-white/40 hover:text-warm-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-warm-white/40 hover:text-warm-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
