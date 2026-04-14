import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BedDouble, Bath, Maximize, MapPin, ArrowRight, ArrowRightLeft } from 'lucide-react';
import { Property } from '../../types';
import { motion } from 'motion/react';
import { useCompare } from '../../context/CompareContext';

interface PropertyCardProps {
  property: Property;
  index: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index }) => {
  const { t } = useTranslation();
  const { addToCompare, isInCompare, removeFromCompare } = useCompare();
  const inCompare = isInCompare(property.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white dark:bg-charcoal/50 border border-charcoal/5 dark:border-warm-white/5 overflow-hidden flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-charcoal/80 backdrop-blur-md text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2 border border-white/10">
          <div className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          {property.type}
        </div>
        
        {/* Compare Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            inCompare ? removeFromCompare(property.id) : addToCompare(property);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${
            inCompare ? 'bg-gold text-white' : 'bg-charcoal/40 text-white hover:bg-gold'
          }`}
          title={inCompare ? 'Remove from comparison' : 'Add to comparison'}
        >
          <ArrowRightLeft size={16} />
        </button>

        <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <Link
            to={`/property/${property.id}`}
            className="bg-warm-white text-charcoal px-6 py-3 text-sm font-medium uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
          >
            {t('properties.details')}
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-serif mb-1 text-charcoal dark:text-warm-white group-hover:text-gold transition-colors">
              <Link to={`/property/${property.id}`}>{property.title}</Link>
            </h3>
            <div className="flex items-center gap-1 text-charcoal/40 dark:text-warm-white/40 text-sm">
              <MapPin size={14} />
              <span>{property.location}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-gold font-serif text-xl font-bold">
              ${property.price.toLocaleString()}
            </span>
          </div>
        </div>

        <p className="text-charcoal/60 dark:text-warm-white/60 text-sm line-clamp-2 mb-4 leading-relaxed">
          {property.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {property.features.slice(0, 3).map((feature, i) => (
            <span key={i} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-charcoal/5 dark:bg-warm-white/5 text-charcoal/60 dark:text-warm-white/60">
              {feature}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 py-6 border-y border-charcoal/5 dark:border-warm-white/5 mb-6">
          <div className="flex flex-col items-center gap-1">
            <BedDouble size={18} className="text-gold" />
            <span className="text-xs font-medium text-charcoal dark:text-warm-white">{property.beds} {t('properties.beds')}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath size={18} className="text-gold" />
            <span className="text-xs font-medium text-charcoal dark:text-warm-white">{property.baths} {t('properties.baths')}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Maximize size={18} className="text-gold" />
            <span className="text-xs font-medium text-charcoal dark:text-warm-white">{property.sqm} {t('properties.sqm')}</span>
          </div>
        </div>

        <Link
          to={`/property/${property.id}`}
          className="mt-auto flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-charcoal dark:text-warm-white hover:text-gold transition-colors group/btn"
        >
          {t('properties.explore')}
          <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
