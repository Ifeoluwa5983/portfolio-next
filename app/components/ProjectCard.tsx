'use client';

import { motion } from 'motion/react';
import type { Project } from '../data';

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <motion.article
      className={`box proj${p.feature ? ' feature' : ''}`}
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22, delay: (index % 2) * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {p.color && <div className="thumb" style={{ background: p.color }} />}
        <span className="where">{p.where}</span>
        <h3>{p.title}</h3>
        <p>{p.body}</p>
        {p.points.length > 0 && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
        <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        {p.link && <div><a className="btn" href={p.link}>View on GitHub</a></div>}
      </div>
      {p.flow && (
        <div className="flow">
          {p.flow.map((s, i) => (
            <motion.div className="step" key={s}
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 + i * 0.12 }}>
              <b>{i + 1}</b>{s}
            </motion.div>
          ))}
        </div>
      )}
    </motion.article>
  );
}
