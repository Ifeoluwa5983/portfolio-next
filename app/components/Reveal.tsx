'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: '0px 0px -40px 0px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 24, delay }}
    >
      {children}
    </motion.div>
  );
}
