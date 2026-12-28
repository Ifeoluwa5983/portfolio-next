'use client';

import { useState } from 'react';

export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`strip${paused ? ' paused' : ''}`}>
      <div className="marquee">
        <div className="track">
          {[...items, ...items].map((s, i) => <span key={i} aria-hidden={i >= items.length}>{s}</span>)}
        </div>
      </div>
      <button className="round" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play the scrolling list' : 'Pause the scrolling list'}>
        {paused ? '▶' : 'II'}
      </button>
    </div>
  );
}
