import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'center',
  className,
  light = false
}) => {
  return (
    <div className={cn(
      'mb-16 space-y-4',
      align === 'center' && 'text-center mx-auto',
      align === 'right' && 'text-right ml-auto',
      className
    )}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className={cn(
          "text-xs uppercase tracking-[0.3em] font-medium",
          light ? "text-gold/80" : "text-gold"
        )}>
          Horizon Estates
        </span>
        <h2 className={cn(
          "text-4xl md:text-5xl lg:text-6xl font-serif mt-2",
          light ? "text-warm-white" : "text-charcoal dark:text-warm-white"
        )}>
          {title}
        </h2>
        {subtitle && (
          <p className={cn(
            "text-lg max-w-2xl mt-6 leading-relaxed",
            align === 'center' && 'mx-auto',
            light ? "text-warm-white/60" : "text-charcoal/60 dark:text-warm-white/60"
          )}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default SectionHeading;
