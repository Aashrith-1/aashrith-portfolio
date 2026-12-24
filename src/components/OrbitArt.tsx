export default function OrbitArt() {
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

