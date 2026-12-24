import { Brain, Database, Satellite, Cpu } from 'lucide-react';
import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import { ContactButton } from './Buttons';
import { ABOUT_TEXT } from '../data';

function Deco({ icon: Icon, className, x, delay }: { icon: typeof Brain; className: string; x: number; delay: number }) {
  return (
    <FadeIn x={x} y={0} delay={delay} duration={0.9} className={`pointer-events-none absolute ${className}`}>
      <div className="flex aspect-square w-full items-center justify-center rounded-[28%] border border-[#D7E2EA]/20"
        style={{ background: 'linear-gradient(135deg, #7621B0 0%, #18011F 70%)', boxShadow: '0 0 60px rgba(182,0,168,.25)' }}>
        <Icon className="h-1/2 w-1/2 text-[#D7E2EA]" strokeWidth={1.2} />
      </div>
    </FadeIn>
  );
}

export default function About() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10">
      <Deco icon={Brain} x={-80} delay={0.1} className="left-[1%] top-[4%] w-[90px] sm:left-[2%] sm:w-[130px] md:left-[4%] md:w-[180px]" />
      <Deco icon={Database} x={-80} delay={0.25} className="bottom-[8%] left-[3%] w-[80px] sm:left-[6%] sm:w-[110px] md:left-[10%] md:w-[150px]" />
      <Deco icon={Satellite} x={80} delay={0.15} className="right-[1%] top-[4%] w-[90px] sm:right-[2%] sm:w-[130px] md:right-[4%] md:w-[180px]" />
      <Deco icon={Cpu} x={80} delay={0.3} className="bottom-[8%] right-[3%] w-[90px] sm:right-[6%] sm:w-[120px] md:right-[10%] md:w-[160px]" />
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn y={40} className="w-full">
            <h2 className="hero-heading w-full text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>About me</h2>
          </FadeIn>
          <AnimatedText text={ABOUT_TEXT} className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]" />
        </div>
        <FadeIn y={20} delay={0.3}><ContactButton /></FadeIn>
      </div>
    </section>
  );
}
