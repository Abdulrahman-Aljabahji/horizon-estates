import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Filter, SlidersHorizontal, ChevronDown, LayoutGrid, Map as MapIcon } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import PropertyCard from '../components/ui/PropertyCard';
import PropertyMap from '../components/PropertyMap';
import { properties } from '../data/properties';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const Properties = () => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                            p.location.toLowerCase().includes(search.toLowerCase());
      const matchesCity = cityFilter === 'All' || p.city === cityFilter;
      const matchesType = typeFilter === 'All' || p.type === typeFilter;
      
      let matchesPrice = true;
      if (priceRange === 'Under 2M') matchesPrice = p.price < 2000000;
      else if (priceRange === '2M - 5M') matchesPrice = p.price >= 2000000 && p.price <= 5000000;
      else if (priceRange === 'Over 5M') matchesPrice = p.price > 5000000;

      return matchesSearch && matchesCity && matchesType && matchesPrice;
    });
  }, [search, cityFilter, typeFilter, priceRange]);

  const cities = ['All', ...new Set(properties.map(p => p.city))];
  const types = ['All', ...new Set(properties.map(p => p.type))];
  const priceRanges = ['All', 'Under 2M', '2M - 5M', 'Over 5M'];

  return (
    <div className="pt-32 pb-20 bg-warm-white dark:bg-charcoal min-h-screen transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title={t('properties.title')}
          subtitle={t('properties.subtitle')}
        />

        {/* Filters Bar */}
        <div className="bg-white dark:bg-charcoal/30 border border-charcoal/5 dark:border-warm-white/5 p-6 mb-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-warm-white/40" size={18} />
              <input
                type="text"
                placeholder={t('common.search_placeholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 text-sm focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            {/* City Filter */}
            <div className="relative group">
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full px-4 py-3 bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 text-sm focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                {cities.map(city => <option key={city} value={city}>{city === 'All' ? t('properties.filter_city') : city}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40 dark:text-warm-white/40" size={16} />
            </div>

            {/* Type Filter */}
            <div className="relative group">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-4 py-3 bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 text-sm focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                {types.map(type => <option key={type} value={type}>{type === 'All' ? t('properties.filter_type') : type}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40 dark:text-warm-white/40" size={16} />
            </div>

            {/* Price Filter */}
            <div className="relative group">
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-3 bg-warm-white/50 dark:bg-charcoal/50 border border-charcoal/10 dark:border-warm-white/10 text-sm focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
              >
                {priceRanges.map(range => <option key={range} value={range}>{range === 'All' ? t('properties.filter_price') : range}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40 dark:text-warm-white/40" size={16} />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <p className="text-sm text-charcoal/60 dark:text-warm-white/60">
            {t('properties.results', { count: filteredProperties.length })}
          </p>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center bg-white dark:bg-charcoal/30 border border-charcoal/5 dark:border-warm-white/5 p-1">
              <button 
                onClick={() => setViewMode('grid')}
                className={cn(
                  "p-2 transition-all",
                  viewMode === 'grid' ? "bg-gold text-white" : "text-charcoal/40 dark:text-warm-white/40 hover:text-gold"
                )}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={cn(
                  "p-2 transition-all",
                  viewMode === 'map' ? "bg-gold text-white" : "text-charcoal/40 dark:text-warm-white/40 hover:text-gold"
                )}
              >
                <MapIcon size={18} />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold">
              <SlidersHorizontal size={14} />
              {t('properties.sort_by')}: <span className="text-gold cursor-pointer">{t('properties.featured')}</span>
            </div>
          </div>
        </div>

        {/* View Content */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-sm overflow-hidden"
          >
            <PropertyMap properties={filteredProperties} />
          </motion.div>
        )}

        {filteredProperties.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-serif mb-4 text-charcoal dark:text-warm-white">{t('common.no_results')}</h3>
            <p className="text-charcoal/60 dark:text-warm-white/60">{t('common.adjust_filters')}</p>
            <button
              onClick={() => { setSearch(''); setCityFilter('All'); setTypeFilter('All'); setPriceRange('All'); }}
              className="mt-8 text-gold uppercase tracking-widest font-bold text-sm hover:underline"
            >
              {t('common.clear_filters')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
