import FadeIn from './FadeIn';
import { SKILLS } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <FadeIn y={40}>
        <h2 className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Skills</h2>
      </FadeIn>
      <div className="mx-auto flex max-w-5xl flex-col">
        {SKILLS.map((s, i) => (
          <FadeIn key={s.number} delay={i * 0.1}>
            <div className={`flex items-start gap-6 py-8 sm:gap-8 sm:py-10 md:gap-10 md:py-12 ${i > 0 ? 'border-t' : ''}`} style={{ borderColor: 'rgba(12,12,12,0.15)' }}>
              <span className="shrink-0 font-black leading-[0.85] text-[#0C0C0C]" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>{s.number}</span>
              <div className="flex flex-col gap-2 pt-1 sm:gap-4">
                <h3 className="font-medium uppercase text-[#0C0C0C]" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{s.name}</h3>
                <p className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{s.description}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
