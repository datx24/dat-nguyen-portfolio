import React from 'react';
import { motion } from 'framer-motion';

const EASE_CINEMA = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: EASE_CINEMA }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({ className = '' }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: EASE_CINEMA }}
      style={{ transformOrigin: 'left' }}
      className={`h-px w-full bg-[#F2F0EA]/12 ${className}`}
    />
  );
}
