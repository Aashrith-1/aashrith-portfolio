import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

function Char({ c, i, total, progress }: { c: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total, end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{c === ' ' ? '\u00A0' : c}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>{c === ' ' ? '\u00A0' : c}</motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  // words stay unbroken; characters animate inside
  const words = text.split(' ');
  let idx = 0;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {w.split('').map((c) => <Char key={idx} c={c} i={idx++} total={text.length} progress={scrollYProgress} />)}
          {wi < words.length - 1 && <Char c=" " i={idx++} total={text.length} progress={scrollYProgress} />}
        </span>
      ))}
    </p>
  );
}
