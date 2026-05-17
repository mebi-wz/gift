import StarField from "./StarField";
import FloatingPetals from "./FloatingPetals";

export default function RevealMessage({ onReveal }) {
  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(135deg, #0f0218 0%, #1a0530 50%, #0d1a2e 100%)",
      flexDirection:"column", gap:24, padding:24,
      fontFamily:"'Georgia', serif",
    }}>
      <StarField />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Playfair+Display:wght@700;900&display=swap');
        @keyframes petalFall { 0%{transform:translateY(-30px) rotate(0deg);opacity:0.8} 100%{transform:translateY(110vh) rotate(720deg);opacity:0} }
        @keyframes starPulse { from{opacity:0.2;transform:scale(0.8)} to{opacity:0.9;transform:scale(1.2)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 30px #f9a8d4,0 0 60px #e879f9} 50%{box-shadow:0 0 50px #f9a8d4,0 0 100px #e879f9,0 0 20px #fff} }
        @keyframes floatUp { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(-120px);opacity:0} }
        @keyframes shimmer { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
      `}</style>
      <FloatingPetals />
      <div style={{
        width:160, height:160, borderRadius:"50%",
        background:"linear-gradient(135deg,#f9a8d4,#e879f9,#818cf8)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:70, animation:"glow 2.5s ease-in-out infinite",
        position:"relative", zIndex:1,
      }}>🎀</div>
      <div style={{
        fontFamily:"'Playfair Display', serif",
        fontSize:"clamp(1.6rem,7vw,2.8rem)",
        color:"#f9a8d4",
        textAlign:"center",
        lineHeight:1.2,
        textShadow:"0 0 30px rgba(249,168,212,0.8)",
        zIndex:1,
        animation:"fadeSlideUp 1s ease forwards",
      }}>
        A Special Message<br/>
        <span style={{fontStyle:"italic", fontSize:"0.7em", color:"#e9d5ff"}}>is waiting for you...</span>
      </div>
      <button
        onClick={onReveal}
        style={{
          background:"linear-gradient(135deg,#f9a8d4,#e879f9,#818cf8)",
          backgroundSize:"200% 200%",
          border:"none", borderRadius:99,
          padding:"18px 48px",
          fontFamily:"'Playfair Display', serif",
          fontSize:18, color:"white", cursor:"pointer",
          letterSpacing:1,
          animation:"shimmer 3s ease infinite, pulse 2s ease-in-out infinite",
          boxShadow:"0 8px 32px rgba(232,121,249,0.5)",
          zIndex:1,
        }}
      >
        ✨ Open Your Gift ✨
      </button>
    </div>
  );
}
