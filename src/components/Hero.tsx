import { useEffect, useState } from 'react';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import { ContactButton } from './Buttons';

const ROLES = ['AI/ML Engineer', 'Data Engineer', 'Software Engineer'];

function useTypewriter(words: string[]) {
  const [text, setText] = useState('');
  useEffect(() => {
    let w = 0, c = 0, del = false, t: number;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let wait = del ? 40 : 90;
      if (!del && c === word.length) { del = true; wait = 1400; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      t = window.setTimeout(tick, wait);
    };
    t = window.setTimeout(tick, 600);
    return () => window.clearTimeout(t);
  }, [words]);
  return text;
}

function useBuffaloTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  return now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit' });
}

function OrbitArt() {
  const sats = [
    { d: 50, dur: 14, size: 5, color: '#BBCCD7' }, { d: 66, dur: 22, size: 4, color: '#B600A8' },
    { d: 82, dur: 31, size: 6, color: '#BE4C00' }, { d: 98, dur: 44, size: 4, color: '#7621B0' },
  ];
  return (
    <div className="relative aspect-square w-full" aria-hidden>
      <div className="absolute inset-[22%] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #BBCCD7 0%, #646973 45%, #18011F 100%)', boxShadow: '0 0 80px rgba(118,33,176,.45), inset -20px -20px 50px rgba(0,0,0,.55)' }} />
      {sats.map((s, i) => (
        <div key={i} className="absolute inset-0 flex items-center justify-center">
          <div className="relative rounded-full border border-[#D7E2EA]/20"
            style={{ width: `${s.d}%`, height: `${s.d}%`, animation: `spin-slow ${s.dur}s linear infinite ${i % 2 ? 'reverse' : ''}` }}>
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ width: s.size * 2, height: s.size * 2, background: s.color, boxShadow: `0 0 14px ${s.color}` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const role = useTypewriter(ROLES);
  const time = useBuffaloTime();
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
  return (
    <section className="relative flex h-screen min-h-[640px] flex-col overflow-x-clip" style={{ overflowX: 'clip' }}>
      <div className="relative z-0 flex flex-1 flex-col px-2.5 md:px-10">
        <FadeIn y={-20} delay={0}>
          <nav className="flex w-full items-center justify-between px-6 pt-6 md:pt-8">
            {nav.map(([l, h]) => (
              <a key={l} href={h} className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]">{l}</a>
            ))}
          </nav>
        </FadeIn>
        <FadeIn y={40} delay={0.15} className="overflow-hidden">
          <p className="mt-6 px-6 text-sm font-light uppercase tracking-widest text-[#D7E2EA] sm:mt-4 md:mt-3 md:text-xl">Hi, i&apos;m</p>
          <h1 className="hero-heading w-full whitespace-nowrap text-[17vw] font-black uppercase leading-none tracking-tight sm:text-[17.5vw] md:text-[18vw] lg:text-[19vw]">Aashrith</h1>
        </FadeIn>
        <div className="flex-1" />
        <div className="flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn y={20} delay={0.35}>
            <p className="max-w-[170px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[240px] md:max-w-[300px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
              I build AI systems that ship.<br />
              <span className="font-medium text-white">{role}<span className="animate-pulse">|</span></span>
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-widest text-[#D7E2EA]/60 sm:text-xs">
              <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />Buffalo, NY · {time}
            </p>
          </FadeIn>
          <FadeIn y={20} delay={0.5}><ContactButton /></FadeIn>
        </div>
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[260px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[360px] sm:translate-y-0 md:w-[440px] lg:w-[500px]">
        <FadeIn y={30} delay={0.6}>
          <div className="pointer-events-auto">
            <Magnet padding={150} strength={3} className="w-full"><OrbitArt /></Magnet>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
