import OrbitArt from './OrbitArt';

const files = import.meta.glob('../assets/face.{png,webp,jpg,jpeg,gif,avif,mp4,webm}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const entry = Object.entries(files)[0];
const src = entry?.[1];
const isVideo = !!entry && /\.(mp4|webm)$/i.test(entry[0]);

/** Shows /src/assets/face.* if present, otherwise the orbit graphic. */
export default function HeroVisual() {
  if (!src) return <OrbitArt />;
  const frame = 'aspect-square w-full overflow-hidden rounded-full border border-[#D7E2EA]/25 object-cover shadow-[0_0_80px_rgba(118,33,176,0.45)]';
  return (
    <div className="relative">
      <div className="absolute -inset-[6%] rounded-full" style={{ background: 'conic-gradient(from 0deg, #B600A8, #7621B0, #BE4C00, #B600A8)', filter: 'blur(28px)', opacity: 0.45, animation: 'spin-slow 12s linear infinite' }} aria-hidden />
      {isVideo
        ? <video src={src} className={`relative ${frame}`} autoPlay loop muted playsInline aria-label="Aashrith" />
        : <img src={src} className={`relative ${frame}`} alt="Aashrith Pandala" draggable={false} />}
    </div>
  );
}
