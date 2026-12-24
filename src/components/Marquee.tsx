import { useEffect, useRef } from 'react';
import { MARQUEE } from '../data';

const COLORS = ['#18011F', '#1b1226', '#14202a', '#1f1410', '#10141f'];
function Tile({ name, group, i }: { name: string; group: string; i: number }) {
  return (
    <div className="flex h-[270px] w-[420px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#D7E2EA]/15 p-7"
      style={{ background: `linear-gradient(135deg, ${COLORS[i % COLORS.length]} 0%, #0C0C0C 100%)` }}>
      <span className="text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60">{group}</span>
      <span className="hero-heading text-5xl font-black uppercase leading-none tracking-tight">{name}</span>
    </div>
  );
}

export default function Marquee() {
  const sec = useRef<HTMLElement>(null), r1 = useRef<HTMLDivElement>(null), r2 = useRef<HTMLDivElement>(null);
  const row1 = MARQUEE.slice(0, 11), row2 = MARQUEE.slice(11);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!sec.current || !r1.current || !r2.current) return;
      const top = window.scrollY + sec.current.getBoundingClientRect().top;
      const offset = (window.scrollY - top + window.innerHeight) * 0.3;
      r1.current.style.transform = `translateX(${offset - 200}px)`;
      r2.current.style.transform = `translateX(${-(offset - 200)}px)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const tri = (a: typeof MARQUEE) => [...a, ...a, ...a];
  return (
    <section ref={sec} className="w-full overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40" aria-label="Technologies">
      <div className="flex flex-col gap-3">
        <div className="w-full overflow-hidden"><div ref={r1} className="flex w-max gap-3" style={{ willChange: 'transform' }}>{tri(row1).map((t, i) => <Tile key={i} {...t} i={i} />)}</div></div>
        <div className="w-full overflow-hidden"><div ref={r2} className="flex w-max gap-3" style={{ willChange: 'transform' }}>{tri(row2).map((t, i) => <Tile key={i} {...t} i={i + 2} />)}</div></div>
      </div>
    </section>
  );
}
