import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Github, ExternalLink, Mail, Star, GitCommit } from 'lucide-react';
import FadeIn from './FadeIn';
import { GhostButton } from './Buttons';
import { PROJECTS, LINKS, type Project } from '../data';

interface RepoInfo { stars: number; pushed: string; }

function useRepo(repo?: string): RepoInfo | null {
  const [info, setInfo] = useState<RepoInfo | null>(null);
  useEffect(() => {
    if (!repo) return;
    const ctl = new AbortController();
    fetch(`https://api.github.com/repos/${repo}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setInfo({ stars: d.stargazers_count ?? 0, pushed: d.pushed_at }))
      .catch(() => { /* offline / rate-limited: badge simply stays hidden */ });
    return () => ctl.abort();
  }, [repo]);
  return info;
}

function useLive(url?: string): 'checking' | 'up' | 'unknown' {
  const [s, setS] = useState<'checking' | 'up' | 'unknown'>('checking');
  useEffect(() => {
    if (!url) return;
    const ctl = new AbortController();
    fetch(url, { mode: 'no-cors', signal: ctl.signal, cache: 'no-store' }).then(() => setS('up')).catch(() => setS('unknown'));
    return () => ctl.abort();
  }, [url]);
  return s;
}

const ago = (iso: string) => {
  const d = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000));
  return d === 0 ? 'today' : d === 1 ? '1 day ago' : d < 60 ? `${d} days ago` : `${Math.floor(d / 30)} months ago`;
};

function Panel({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[28px] border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.04] p-5 md:rounded-[40px] md:p-8 ${className}`}>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#B600A8]">{label}</p>
      {children}
    </div>
  );
}

function Card({ p, index, total, progress }: { p: Project; index: number; total: number; progress: MotionValue<number> }
) {
  const target = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, target]);
  const repo = useRepo(p.repo);
  const live = useLive(p.live);
  return (
    <div className="mb-8 md:sticky md:top-24 md:mb-0 md:h-[96vh] lg:top-28">
      <motion.article style={{ scale, ['--off' as string]: `${index * 28}px` }} className="md:top-[var(--off)] origin-top rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:absolute md:left-0 md:right-0 md:rounded-[60px] md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5 sm:gap-8">
            <span className="font-black leading-[0.85] text-[#D7E2EA]" style={{ fontSize: 'clamp(3rem, 8vw, 120px)' }}>{p.number}</span>
            <div className="flex flex-col gap-1">
              <span className="font-medium uppercase text-[#D7E2EA]" style={{ fontSize: 'clamp(0.8rem, 1.6vw, 1.4rem)' }}>{p.category} · {p.stack}</span>
              <h3 className="font-light tracking-wide text-[#D7E2EA]" style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}>{p.name}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#D7E2EA]/70">
                {p.live && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${live === 'up' ? 'animate-pulse bg-green-400' : 'bg-yellow-400'}`} />
                    {live === 'up' ? 'Live now' : live === 'checking' ? 'Checking…' : 'Live demo'}
                  </span>
                )}
                {repo && <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" />{repo.stars}</span>}
                {repo && <span className="inline-flex items-center gap-1"><GitCommit className="h-3.5 w-3.5" />updated {ago(repo.pushed)}</span>}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {p.github && <GhostButton href={p.github}><Github className="h-4 w-4" />GitHub</GhostButton>}
            {p.live && <GhostButton href={p.live}><ExternalLink className="h-4 w-4" />Live Demo</GhostButton>}
            {p.contact && <GhostButton href={`mailto:${LINKS.email}?subject=${encodeURIComponent('Cognitive Multi-Modal Agent: demo / code request')}`} external={false}><Mail className="h-4 w-4" />Request Demo</GhostButton>}
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-[40%_1fr] md:gap-5">
          <div className="flex flex-col gap-4 md:gap-5">
            <Panel label="Situation"><p className="font-light leading-relaxed text-[#D7E2EA]" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)' }}>{p.situation}</p></Panel>
            <Panel label="Task"><p className="font-light leading-relaxed text-[#D7E2EA]" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)' }}>{p.task}</p></Panel>
          </div>
          <div className="flex flex-col gap-4 md:gap-5">
            <Panel label="Action">
              <ul className="flex flex-col gap-2.5">
                {p.action.map((a) => <li key={a} className="font-light leading-relaxed text-[#D7E2EA]" style={{ fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)' }}>— {a}</li>)}
              </ul>
            </Panel>
            <Panel label="Result" className="flex-1">
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>{m.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-widest text-[#D7E2EA]/70">{m.label}</div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section ref={ref} id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10">
      <FadeIn y={40} className="py-20 sm:py-24 md:py-32">
        <h2 className="hero-heading w-full text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>Project</h2>
      </FadeIn>
      <div className="mx-auto max-w-[1760px]">
        {PROJECTS.map((p, i) => <Card key={p.number} p={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}
