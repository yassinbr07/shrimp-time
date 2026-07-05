import * as React from 'react';
import { motion } from 'framer-motion';

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.45em] text-gold/90">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl md:text-6xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">{description}</p>
    </motion.div>
  );
}
