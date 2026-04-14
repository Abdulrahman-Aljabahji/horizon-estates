import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Award, Clock, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import PropertyCard from '../components/ui/PropertyCard';
import SectionHeading from '../components/ui/SectionHeading';
import { properties } from '../data/properties';

const Home = () => {
  const { t } = useTranslation();
  const featuredProperties = properties.slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Estate"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 dark:bg-charcoal/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-warm-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="text-sm uppercase tracking-[0.4em] font-medium text-gold">{t('common.excellence')}</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight max-w-5xl mx-auto">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-warm-white/80 leading-relaxed font-light">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <Link to="/properties">
                <Button size="lg" className="min-w-[200px]">
                  {t('hero.cta_view')}
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="min-w-[200px] border-white text-white hover:bg-white hover:text-charcoal">
                  {t('hero.cta_contact')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">{t('common.scroll')}</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <motion.div
              animate={{ y: [0, 48] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute top-0 left-0 w-full h-1/3 bg-gold"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-warm-white dark:bg-charcoal transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title={t('home.featured')}
            subtitle={t('home.featured_sub')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/properties">
              <Button variant="outline" className="group">
                {t('common.view_all')}
                <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden bg-white dark:bg-black border-y border-charcoal/5 dark:border-warm-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600607687940-467f5b637a53?auto=format&fit=crop&w=1920&q=80" 
            alt="Background" 
            className="w-full h-full object-cover opacity-[0.03] dark:opacity-[0.07] grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: t('stats.sold'), value: '1.2k+' },
              { label: t('stats.clients'), value: '950+' },
              { label: t('stats.cities'), value: '12' },
              { label: t('stats.experience'), value: '25' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl md:text-5xl font-serif text-gold mb-2">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-charcoal/40 dark:text-warm-white/40 font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-32 bg-warm-white dark:bg-charcoal transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title={t('destinations.title')}
            subtitle={t('destinations.subtitle')}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Dubai', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', count: 42 },
              { name: 'Istanbul', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', count: 28 },
              { name: 'London', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80', count: 15 },
              { name: 'New York', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80', count: 12 }
            ].map((city, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-96 overflow-hidden cursor-pointer"
              >
                <img 
                  src={city.img} 
                  alt={city.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-8 left-8 transform group-hover:-translate-y-2 transition-transform duration-500">
                  <h4 className="text-3xl font-serif text-white mb-1">{city.name}</h4>
                  <p className="text-gold text-xs uppercase tracking-[0.2em] font-bold">{city.count} {t('nav.properties')}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-charcoal text-warm-white relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 transform translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeading
                title={t('home.why_us')}
                subtitle={t('home.why_us_sub')}
                align="left"
                light
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-12">
                {[
                  { icon: Shield, title: t('why_us.secure'), desc: t('why_us.secure_desc'), img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80' },
                  { icon: Award, title: t('why_us.premium'), desc: t('why_us.premium_desc'), img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80' },
                  { icon: Clock, title: t('why_us.expert'), desc: t('why_us.expert_desc'), img: 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&w=400&q=80' },
                  { icon: Star, title: t('why_us.bespoke'), desc: t('why_us.bespoke_desc'), img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=400&q=80' }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group space-y-4"
                  >
                    <div className="relative h-32 overflow-hidden mb-4 rounded-sm">
                      <img 
                        src={item.img} 
                        alt={item.title} 
                        className="w-full h-full object-cover opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-charcoal/40 group-hover:bg-transparent transition-colors" />
                      <div className="absolute top-4 left-4 w-10 h-10 bg-gold/20 backdrop-blur-md flex items-center justify-center rounded-sm">
                        <item.icon className="text-gold" size={20} />
                      </div>
                    </div>
                    <h4 className="text-xl font-serif text-charcoal dark:text-warm-white group-hover:text-gold transition-colors">{item.title}</h4>
                    <p className="text-warm-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="aspect-[4/5] overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1600607687940-467f5b637a53?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute -bottom-10 -left-10 bg-gold p-10 hidden md:block">
                <p className="text-4xl font-serif text-white">25+</p>
                <p className="text-xs uppercase tracking-widest text-white/80 mt-2">{t('common.years_excellence')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-warm-white dark:bg-charcoal transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            title={t('home.testimonials')}
            subtitle={t('home.testimonials_sub')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Alexander Wright', role: 'CEO, Tech Ventures', text: 'Horizon Estates redefined my expectations of real estate. Their attention to detail and understanding of luxury is unparalleled.' },
              { name: 'Elena Rodriguez', role: 'Interior Designer', text: 'As a designer, I appreciate architectural integrity. Horizon only represents properties that are true works of art.' },
              { name: 'Marcus Chen', role: 'International Investor', text: 'Their market insights and professional handling of complex international transactions made my investment seamless.' }
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-charcoal/30 p-10 border border-charcoal/5 dark:border-warm-white/5 relative"
              >
                <Quote className="text-gold/20 absolute top-6 right-6" size={40} />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
                <p className="text-charcoal/70 dark:text-warm-white/70 italic mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-serif text-lg text-charcoal dark:text-warm-white">{t.name}</p>
                  <p className="text-xs uppercase tracking-widest text-gold mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-32 bg-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=80"
            alt="Pattern"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">
            {t('home.contact_cta')}
          </h2>
          <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
            {t('home.contact_cta_sub')}
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-charcoal hover:bg-warm-white border-none min-w-[240px]">
              {t('home.contact_cta_btn')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
