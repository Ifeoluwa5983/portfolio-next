'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

export function Typed({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(lines[0]);

  useEffect(() => {
    if (reduce) return;
    let line = 0;
    let pos = lines[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (deleting) {
        pos -= 1;
        if (pos <= 6) {
          deleting = false;
          line = (line + 1) % lines.length;
        }
      } else {
        pos += 1;
      }
      setText(lines[line].slice(0, Math.max(pos, 0)));
      const done = !deleting && pos >= lines[line].length;
      if (done) deleting = true;
      timer = setTimeout(tick, done ? 2200 : deleting ? 28 : 55);
    };
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [lines, reduce]);

  return (
    <span className="typed" aria-label={lines[0]}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
