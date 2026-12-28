'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { typedLines } from '../data';
import { Typed } from './Typed';

const spring = { type: 'spring', stiffness: 160, damping: 18 } as const;
const bob = (delay: number) => ({ y: [0, -8, 0], transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay } });

function Cursor({ name, color, className, path, delay }: { name: string; color: string; className: string; path: { x: number[]; y: number[] }; delay: number }) {
  return (
    <motion.div
      className={`cursor ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, x: path.x, y: path.y }}
      transition={{ opacity: { delay, duration: 0.4 }, x: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay }, y: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay } }}
    >
      <svg viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.4L20 11z" fill={color} stroke="#111" strokeWidth="2" strokeLinejoin="round" /></svg>
      <span>{name}</span>
    </motion.div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const leftY = useTransform(scrollY, [0, 600], [0, -60]);
  const rightY = useTransform(scrollY, [0, 600], [0, -100]);

  return (
    <header className="canvas" id="top">
      <div className="stage">
        <motion.div className="left" aria-hidden="true" style={{ y: leftY }}
          initial={{ opacity: 0, x: -80, rotate: -8 }} animate={{ opacity: 1, x: 0, rotate: -2 }} transition={{ ...spring, delay: 0.35 }}>
          <motion.div className="box code" animate={bob(0)}>
            <div className="bar"><i /><i /><i /></div>
            <pre>
              <span className="k">BEGIN</span>;{'\n'}
              <span className="k">SELECT</span> stock{'\n'}
              {' '}<span className="k">FROM</span> variants{'\n'}
              {' '}<span className="k">ORDER BY</span> id{'\n'}
              {' '}<span className="k">FOR UPDATE</span>;{'\n'}
              <span className="k">COMMIT</span>; <span className="s">-- 1 sold</span>
            </pre>
          </motion.div>
          <motion.div className="box float ok" animate={bob(1.2)} whileHover={{ rotate: -3, scale: 1.04 }}>HTTP 200 OK</motion.div>
        </motion.div>

        <motion.div className="frame" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
          <motion.span className="name" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>Frame · About me</motion.span>
          {['a', 'b', 'c', 'd'].map((h, i) => (
            <motion.i key={h} className={`h ${h}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.25 + i * 0.07 }} />
          ))}
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.1 }}>
            Ifeoluwa Dorcas Oluwafemi
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.2 }}>
            Backend and AI engineer. For 7 years I&apos;ve built the parts of products that have to be right: payments, inventory,
            permissions, and LLM workflows that real people depend on.
          </motion.p>
          <motion.div className="prompt" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 }}>
            <Typed lines={typedLines} />
            <a className="btn dark" href="#contact">Hire me</a>
          </motion.div>
          <p className="meta">Lagos, Nigeria · works remote, UTC+1</p>
          <motion.span className="size" aria-hidden="true" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.7 }}>
            Open to remote roles
          </motion.span>
        </motion.div>

        <motion.div className="right-col" aria-hidden="true" style={{ y: rightY }}
          initial={{ opacity: 0, x: 80, rotate: 8 }} animate={{ opacity: 1, x: 0, rotate: 2 }} transition={{ ...spring, delay: 0.45 }}>
          <motion.div className="box float stat" animate={bob(0.6)} whileHover={{ rotate: 3, scale: 1.04 }}>380,000<small>merchants on Bumpa</small></motion.div>
          <motion.div className="box float" animate={bob(1.8)}><span className="lbl">tests</span><b>27 passing</b></motion.div>
          <motion.svg className="db" viewBox="0 0 86 100" animate={{ rotate: [0, -6, 0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M3 18v64c0 9 18 15 40 15s40-6 40-15V18" fill="#f3f2ee" stroke="#111" strokeWidth="3" />
            <ellipse cx="43" cy="18" rx="40" ry="15" fill="#fff" stroke="#111" strokeWidth="3" />
            <path d="M3 50c0 9 18 15 40 15s40-6 40-15" fill="none" stroke="#111" strokeWidth="3" />
          </motion.svg>
        </motion.div>

        <Cursor name="Ifeoluwa" color="#ffd23f" className="c1" delay={1} path={{ x: [0, 40, 70, 20, 0], y: [0, -10, 30, 20, 0] }} />
        <Cursor name="Your team" color="#e9e7e1" className="c2" delay={1.6} path={{ x: [0, 40, -30, -10, 0], y: [0, -50, -90, -20, 0] }} />
      </div>
    </header>
  );
}
