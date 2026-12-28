'use client';

import { motion } from 'motion/react';

export function TimeBar({ left, width }: { left: number; width: number }) {
  return (
    <div className="span" aria-hidden="true">
      <motion.i
        style={{ marginLeft: `${left}%` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${width}%` }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
