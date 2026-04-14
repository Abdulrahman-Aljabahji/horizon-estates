import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import SectionHeading from '../components/ui/SectionHeading';
import { Award, Users, Globe, Shield } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-32 pb-20 bg-warm-white dark:bg-charcoal transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              title={t('about.title')}
              subtitle={t('about.subtitle')}
              align="left"
            />
            <div className="space-y-6 text-charcoal/70 dark:text-warm-white/70 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Our Office"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-gold p-12 hidden md:block">
              <p className="text-5xl font-serif text-white">25</p>
              <p className="text-xs uppercase tracking-widest text-white/80 mt-2">{t('common.years_trust')}</p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="py-20 border-y border-charcoal/10 dark:border-warm-white/10 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Shield, title: t('about.integrity'), desc: t('about.integrity_desc') },
              { icon: Award, title: t('about.excellence'), desc: t('about.excellence_desc') },
              { icon: Users, title: t('about.discretion'), desc: t('about.discretion_desc') },
              { icon: Globe, title: t('about.global'), desc: t('about.global_desc') }
            ].map((v, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="w-16 h-16 bg-gold/10 flex items-center justify-center rounded-full mx-auto mb-6">
                  <v.icon className="text-gold" size={32} />
                </div>
                <h4 className="text-xl font-serif text-charcoal dark:text-warm-white">{v.title}</h4>
                <p className="text-sm text-charcoal/60 dark:text-warm-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <SectionHeading
            title={t('about.team_title')}
            subtitle={t('about.team_subtitle')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Julian Vane', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80' },
              { name: 'Sophia Laurent', role: 'Head of International Sales', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80' },
              { name: 'David Chen', role: 'Chief Investment Officer', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80' }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                  <img
                    src={member.img}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-2xl font-serif text-charcoal dark:text-warm-white">{member.name}</h4>
                <p className="text-xs uppercase tracking-widest text-gold mt-1 font-bold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
