import { Mail, Github, Linkedin, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import FadeIn from './FadeIn';
import { LINKS, BACKGROUND } from '../data';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${LINKS.email}`; }
  };
  const btn = 'inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-8';
  return (
    <section id="contact" className="relative z-10 bg-[#0C0C0C] px-5 pb-10 pt-24 sm:px-8 md:px-10 md:pt-32">
      <FadeIn y={40}>
        <h2 className="hero-heading w-full text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Contact</h2>
      </FadeIn>
      <FadeIn y={20} delay={0.15}>
        <p className="mx-auto mt-8 max-w-xl text-center font-light uppercase tracking-wide text-[#D7E2EA]" style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.3rem)' }}>Open to AI/ML, Data and Software Engineer opportunities. Let&apos;s talk.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          <a href={`mailto:${LINKS.email}`} className={btn}><Mail className="h-4 w-4" />Email</a>
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={btn}><Github className="h-4 w-4" />GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={btn}><Linkedin className="h-4 w-4" />LinkedIn</a>
          <button type="button" onClick={copy} className={btn} aria-live="polite">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Copied' : LINKS.email}</button>
        </div>
      </FadeIn>
      <FadeIn y={30} delay={0.2}>
        <div className="mx-auto mt-24 grid max-w-5xl gap-10 border-t border-[#D7E2EA]/15 pt-12 text-[#D7E2EA] md:grid-cols-3">
          {([['Education', BACKGROUND.education], ['Certifications', BACKGROUND.certs], ['Leadership', BACKGROUND.leadership]] as const).map(([t, items]) => (
            <div key={t}>
              <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[#B600A8]">{t}</h3>
              <ul className="flex flex-col gap-2 font-light leading-relaxed">{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-16 text-center text-xs uppercase tracking-widest text-[#D7E2EA]/50">© {new Date().getFullYear()} Aashrith Pandala</p>
      </FadeIn>
    </section>
  );
}
