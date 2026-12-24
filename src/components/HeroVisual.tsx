import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import OrbitArt from './OrbitArt';

const files = import.meta.glob('../assets/face.{png,webp,jpg,jpeg,gif,avif,mp4,webm}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const entry = Object.entries(files)[0];
const src = entry?.[1];
const isVideo = !!entry && /\.(mp4|webm)$/i.test(entry[0]);

/** Shows src/assets/face.* (floating, cursor-tilting) if present, otherwise the orbit graphic. */
export default function HeroVisual() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 }), sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotateX = useTransform(sy, [-1, 1], [12, -12]);

  useEffect(() => {
    if (!src) return;
    const move = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my]);

  if (!src) return <OrbitArt />;
  const frame = 'relative aspect-square w-full overflow-hidden rounded-full border border-[#D7E2EA]/30 object-cover shadow-[0_0_80px_rgba(118,33,176,0.45)]';
  return (
    <div style={{ perspective: 900 }}>
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="relative">
          <div className="absolute -inset-[6%] rounded-full" aria-hidden
            style={{ background: 'conic-gradient(from 0deg, #B600A8, #7621B0, #BE4C00, #B600A8)', filter: 'blur(28px)', opacity: 0.5, animation: 'spin-slow 12s linear infinite' }} />
          {isVideo
            ? <video src={src} className={frame} autoPlay loop muted playsInline aria-label="Aashrith Pandala" />
            : <img src={src} className={frame} alt="Aashrith Pandala" draggable={false} />}
        </div>
      </motion.div>
    </div>
  );
}
