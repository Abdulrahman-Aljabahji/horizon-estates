import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import SectionHeading from '../components/ui/SectionHeading';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import Button from '../components/ui/Button';

const Contact = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-32 pb-20 bg-warm-white dark:bg-charcoal transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-20">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-serif border-b border-charcoal/10 dark:border-warm-white/10 pb-4 text-charcoal dark:text-warm-white">{t('contact.info_title')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full shrink-0">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-2">{t('contact.office_dubai')}</h4>
                    <p className="text-sm text-charcoal/60 dark:text-warm-white/60 leading-relaxed">
                      124 Luxury Way, Emirates Hills<br />Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full shrink-0">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-2">{t('contact.office_istanbul')}</h4>
                    <p className="text-sm text-charcoal/60 dark:text-warm-white/60 leading-relaxed">
                      Bebek Mah. Cevdet Paşa Cad. No: 45<br />Beşiktaş, Istanbul, Turkey
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-serif border-b border-charcoal/10 dark:border-warm-white/10 pb-4 text-charcoal dark:text-warm-white">Direct Lines</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full shrink-0">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1">General Inquiries</h4>
                    <p className="text-sm font-serif">+971 4 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full shrink-0">
                    <Mail className="text-gold" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Email Us</h4>
                    <p className="text-sm font-serif">contact@horizonestates.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-charcoal text-warm-white p-8 space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Clock size={20} />
                <h4 className="font-bold uppercase tracking-widest text-xs">Office Hours</h4>
              </div>
              <p className="text-sm text-warm-white/60">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-sm text-warm-white/60">Saturday: 10:00 AM - 4:00 PM</p>
              <p className="text-xs italic text-gold/60 mt-4">* Private viewings available by appointment only.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-charcoal/30 border border-charcoal/10 dark:border-warm-white/10 p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="text-gold" size={24} />
                <h3 className="text-3xl font-serif text-charcoal dark:text-warm-white">{t('contact.form_submit')}</h3>
              </div>
              
              <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.form_name')}</label>
                  <input type="text" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-4 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="Alexander Wright" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.form_email')}</label>
                  <input type="email" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-4 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="alexander@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.form_phone')}</label>
                  <input type="tel" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-4 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="+971 50 000 0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.form_subject')}</label>
                  <select className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-4 text-sm focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer">
                    <option>Property Inquiry</option>
                    <option>Listing a Property</option>
                    <option>Investment Consultation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.form_message')}</label>
                  <textarea rows={6} className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-4 text-sm focus:outline-none focus:border-gold transition-colors resize-none" placeholder="How can we assist you today?"></textarea>
                </div>
                <div className="md:col-span-2">
                  <Button className="w-full md:w-auto min-w-[200px]" size="lg">{t('contact.form_submit')}</Button>
                </div>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 h-[400px] bg-charcoal/5 dark:bg-warm-white/5 border border-charcoal/10 dark:border-warm-white/10 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 grayscale">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Map" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white dark:bg-charcoal p-6 shadow-2xl border border-gold/20 flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-full">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <p className="font-serif font-bold text-charcoal dark:text-warm-white">Horizon Estates HQ</p>
                  <p className="text-[10px] uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40">Dubai, UAE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
