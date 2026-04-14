import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRightLeft, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { Link } from 'react-router-dom';

const CompareBar = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-6">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-charcoal text-white shadow-2xl border border-gold/20 overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <ArrowRightLeft size={18} className="text-gold" />
              <span className="text-sm font-serif tracking-tight">Compare Properties ({compareList.length}/3)</span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowModal(true)}
                disabled={compareList.length < 2}
                className="bg-gold text-white px-4 py-1.5 text-xs uppercase tracking-widest font-bold hover:bg-gold/90 transition-colors disabled:opacity-50"
              >
                Compare Now
              </button>
              <button onClick={clearCompare} className="text-white/40 hover:text-white transition-colors">
                <Trash2 size={16} />
              </button>
              <button onClick={() => setIsExpanded(!isExpanded)} className="text-white/40 hover:text-white transition-colors">
                {isExpanded ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                className="p-4 grid grid-cols-3 gap-4 bg-black/50"
              >
                {compareList.map((property) => (
                  <div key={property.id} className="relative group">
                    <img 
                      src={property.images[0]} 
                      alt={property.title} 
                      className="w-full h-20 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      onClick={() => removeFromCompare(property.id)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg"
                    >
                      <X size={12} />
                    </button>
                    <p className="text-[10px] mt-2 truncate font-medium text-white/80">{property.title}</p>
                  </div>
                ))}
                {[...Array(3 - compareList.length)].map((_, i) => (
                  <div key={i} className="border border-dashed border-white/10 flex items-center justify-center h-20 text-white/20 text-[10px] uppercase tracking-widest">
                    Add Property
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Comparison Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6"
          >
            <div className="bg-warm-white dark:bg-charcoal w-full max-w-6xl max-h-[90vh] overflow-y-auto relative">
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-charcoal/40 dark:text-warm-white/40 hover:text-gold transition-colors z-10"
              >
                <X size={32} />
              </button>

              <div className="p-12">
                <h2 className="text-4xl font-serif mb-12 text-center">Property Comparison</h2>
                
                <div className="grid grid-cols-4 gap-8">
                  {/* Labels */}
                  <div className="space-y-8 pt-[200px]">
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Price</div>
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Location</div>
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Type</div>
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Bedrooms</div>
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Bathrooms</div>
                    <div className="h-12 flex items-center text-xs uppercase tracking-[0.2em] font-bold text-charcoal/40 dark:text-warm-white/40 border-b border-charcoal/5 dark:border-warm-white/5">Area</div>
                  </div>

                  {/* Properties */}
                  {compareList.map((property) => (
                    <div key={property.id} className="space-y-8 text-center">
                      <div className="h-[200px] mb-8">
                        <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover shadow-xl" referrerPolicy="no-referrer" />
                        <h3 className="mt-4 font-serif text-lg truncate">{property.title}</h3>
                      </div>
                      <div className="h-12 flex items-center justify-center text-xl font-bold text-gold border-b border-charcoal/5 dark:border-warm-white/5">${property.price.toLocaleString()}</div>
                      <div className="h-12 flex items-center justify-center text-sm border-b border-charcoal/5 dark:border-warm-white/5">{property.city}</div>
                      <div className="h-12 flex items-center justify-center text-sm border-b border-charcoal/5 dark:border-warm-white/5">{property.type}</div>
                      <div className="h-12 flex items-center justify-center text-sm border-b border-charcoal/5 dark:border-warm-white/5">{property.beds}</div>
                      <div className="h-12 flex items-center justify-center text-sm border-b border-charcoal/5 dark:border-warm-white/5">{property.baths}</div>
                      <div className="h-12 flex items-center justify-center text-sm border-b border-charcoal/5 dark:border-warm-white/5">{property.sqm} sqm</div>
                      <Link 
                        to={`/property/${property.id}`}
                        onClick={() => setShowModal(false)}
                        className="block w-full bg-charcoal dark:bg-black text-white py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CompareBar;
