import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = (e: MouseEvent) => { if (glow.current) glow.current.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`; };
    window.addEventListener('mousemove', m);
    return () => window.removeEventListener('mousemove', m);
  }, []);
  return (
    <div className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <motion.div className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left" style={{ scaleX, background: 'linear-gradient(90deg,#B600A8,#BE4C00)' }} />
      <div ref={glow} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[400px] w-[400px] rounded-full opacity-30 md:block" style={{ background: 'radial-gradient(circle, rgba(182,0,168,.35), transparent 65%)', willChange: 'transform' }} />
      <main>
        <Hero /><Marquee /><About /><Skills /><Projects /><Contact />
      </main>
    </div>
  );
}
