import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { BedDouble, Bath, Maximize, MapPin, Check, Calendar, Phone, Mail, ArrowLeft, Share2, Heart } from 'lucide-react';
import { properties } from '../data/properties';
import Button from '../components/ui/Button';
import MortgageCalculator from '../components/MortgageCalculator';

const PropertyDetails = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const property = properties.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!property) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-3xl font-serif mb-4">{t('details.not_found')}</h2>
        <Link to="/properties" className="text-gold hover:underline">{t('details.back_to_props')}</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-warm-white dark:bg-charcoal transition-colors duration-500">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/properties" className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold hover:text-gold transition-colors">
          <ArrowLeft size={16} />
          {t('details.back')}
        </Link>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-charcoal/5 dark:hover:bg-warm-white/5 rounded-full transition-colors">
            <Share2 size={20} />
          </button>
          <button className="p-2 hover:bg-charcoal/5 dark:hover:bg-warm-white/5 rounded-full transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Gallery & Info */}
          <div className="lg:col-span-2 space-y-10">
            {/* Gallery */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="aspect-[16/9] overflow-hidden bg-charcoal/10"
              >
                <img
                  src={property.images[activeImage]}
                  alt={property.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${activeImage === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Title & Price */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-charcoal/10 dark:border-warm-white/10 pb-8">
              <div>
                <span className="text-xs uppercase tracking-[0.3em] font-medium text-gold">{property.type}</span>
                <h1 className="text-4xl md:text-5xl font-serif mt-2 text-charcoal dark:text-warm-white">{property.title}</h1>
                <div className="flex items-center gap-2 text-charcoal/60 dark:text-warm-white/60 mt-4">
                  <MapPin size={18} />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40 mb-1">{t('details.asking_price')}</p>
                <p className="text-4xl font-serif font-bold text-gold">${property.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-b border-charcoal/10 dark:border-warm-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-sm">
                  <BedDouble className="text-gold" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-serif font-bold text-charcoal dark:text-warm-white">{property.beds}</p>
                  <p className="text-xs uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40">{t('details.bedrooms')}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-sm">
                  <Bath className="text-gold" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-serif font-bold text-charcoal dark:text-warm-white">{property.baths}</p>
                  <p className="text-xs uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40">{t('details.bathrooms')}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-sm">
                  <Maximize className="text-gold" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-serif font-bold text-charcoal dark:text-warm-white">{property.sqm}</p>
                  <p className="text-xs uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40">{t('details.area')}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/10 flex items-center justify-center rounded-sm">
                  <Calendar className="text-gold" size={24} />
                </div>
                <div>
                  <p className="text-2xl font-serif font-bold text-charcoal dark:text-warm-white">2023</p>
                  <p className="text-xs uppercase tracking-widest text-charcoal/40 dark:text-warm-white/40">{t('details.built')}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-charcoal dark:text-warm-white">{t('details.description')}</h3>
              <p className="text-charcoal/70 dark:text-warm-white/70 leading-relaxed text-lg">
                {property.description}
              </p>
              <p className="text-charcoal/70 dark:text-warm-white/70 leading-relaxed">
                Experience the pinnacle of luxury living in this exceptional estate. Every corner of this property has been meticulously designed to provide an unparalleled lifestyle. From the high-end finishes to the breathtaking views, this is more than just a home—it's a statement of success and refined taste.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-charcoal dark:text-warm-white">{t('details.features')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-gold/20 flex items-center justify-center rounded-full">
                      <Check size={12} className="text-gold" />
                    </div>
                    <span className="text-charcoal/80 dark:text-warm-white/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-charcoal dark:text-warm-white">{t('details.location')}</h3>
              <div className="aspect-video bg-charcoal/5 dark:bg-warm-white/5 border border-charcoal/10 dark:border-warm-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 grayscale">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Map" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-12 h-12 bg-gold flex items-center justify-center rounded-full shadow-lg">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest">{property.location}</p>
                </div>
              </div>
            </div>

            {/* Virtual Tour */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif text-charcoal dark:text-warm-white">{t('details.virtual_tour')}</h3>
              <div className="relative aspect-video bg-black group cursor-pointer overflow-hidden">
                <img 
                  src={property.images[1] || property.images[0]} 
                  alt="Virtual Tour Preview" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <div className="w-20 h-20 bg-gold/90 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                  <p className="text-white uppercase tracking-[0.3em] font-bold text-sm drop-shadow-lg">{t('details.start_tour')}</p>
                </div>
              </div>
            </div>

            {/* Mortgage Calculator */}
            <MortgageCalculator propertyPrice={property.price} />
          </div>

          {/* Right Column: Contact Form */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-charcoal/30 border border-charcoal/10 dark:border-warm-white/10 p-8 sticky top-32">
              <h4 className="text-2xl font-serif mb-6 text-charcoal dark:text-warm-white">{t('contact.inquire')}</h4>
              <form className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40 mb-2 block">{t('contact.form_name')}</label>
                  <input type="text" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40 mb-2 block">{t('contact.form_email')}</label>
                  <input type="email" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40 mb-2 block">{t('contact.form_phone')}</label>
                  <input type="tel" className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors" placeholder="+971 50 000 0000" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40 mb-2 block">{t('contact.form_message')}</label>
                  <textarea rows={4} className="w-full bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none" placeholder="I am interested in this property..." defaultValue={`I am interested in ${property.title}. Please provide more information.`}></textarea>
                </div>
                <Button className="w-full">{t('contact.schedule')}</Button>
              </form>

              <div className="mt-8 pt-8 border-t border-charcoal/10 dark:border-warm-white/10 space-y-4">
                <p className="text-xs uppercase tracking-widest font-bold text-charcoal/40 dark:text-warm-white/40">{t('contact.direct')}</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full">
                    <Phone className="text-gold" size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-charcoal dark:text-warm-white">+971 4 123 4567</p>
                    <p className="text-xs text-charcoal/40 dark:text-warm-white/40">{t('contact.office_line')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold/10 flex items-center justify-center rounded-full">
                    <Mail className="text-gold" size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-charcoal dark:text-warm-white">sales@horizonestates.com</p>
                    <p className="text-xs text-charcoal/40 dark:text-warm-white/40">{t('contact.sales_dept')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
