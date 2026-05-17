export const PETALS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 6,
  duration: 5 + Math.random() * 5,
  size: 10 + Math.random() * 18,
  rotate: Math.random() * 360,
  color: ["#f9a8d4","#fbcfe8","#fde68a","#e9d5ff","#fca5a5","#c4b5fd"][Math.floor(Math.random()*6)],
}));

export default function FloatingPetals() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:0 }}>
      {PETALS.map(p => (
        <div key={p.id} style={{
          position:"absolute", left:`${p.left}%`, top:"-30px",
          width: p.size, height: p.size,
          borderRadius: "50% 0 50% 0",
          background: p.color,
          opacity: 0.75,
          animation: `petalFall ${p.duration}s ${p.delay}s infinite linear`,
          transform: `rotate(${p.rotate}deg)`,
        }}/>
      ))}
    </div>
  );
}
