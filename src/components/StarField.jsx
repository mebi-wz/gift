export const STARS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: 2 + Math.random() * 4,
  delay: Math.random() * 3,
}));

export default function StarField() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
      {STARS.map(s => (
        <div key={s.id} style={{
          position:"absolute",
          left:`${s.left}%`, top:`${s.top}%`,
          width: s.size, height: s.size,
          borderRadius:"50%",
          background:"white",
          opacity: 0.6,
          animation:`starPulse 2s ${s.delay}s infinite alternate`,
          boxShadow:`0 0 ${s.size*2}px white`,
        }}/>
      ))}
    </div>
  );
}
