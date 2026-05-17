import { useState, useEffect } from "react";
import StarField from "./StarField";
import FloatingPetals from "./FloatingPetals";
import birthdayQueen from "../assets/birthday_queen.png";

const messages = [
  "Happy Birthday, Kidu! 🎉",
  "7 Years of True Friendship 🌸",
  "The Strongest Girl I Know 💪",
  "So Grateful to Know You ✨",
];

const photos = [birthdayQueen];

export default function MainCelebration() {
  const [msgIdx, setMsgIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(247);
  const [hearts, setHearts] = useState([]);
  const [showWish, setShowWish] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setMsgIdx(m => (m+1) % messages.length), 3000);
    return () => clearInterval(t);
  }, []);

  const spawnHearts = () => {
    const newHearts = Array.from({length: 8}, (_, i) => ({
      id: Date.now() + i,
      x: 40 + Math.random()*20,
      delay: i * 0.1,
    }));
    setHearts(h => [...h, ...newHearts]);
    setTimeout(() => setHearts(h => h.filter(hh => !newHearts.find(n => n.id === hh.id))), 2000);
  };

  const handleLike = () => {
    if (!liked) { setLikeCount(c=>c+1); spawnHearts(); }
    else setLikeCount(c=>c-1);
    setLiked(l=>!l);
  };

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg, #0f0218 0%, #1a0530 50%, #0d1a2e 100%)",
      padding:"32px 20px 60px",
      fontFamily:"'Cormorant Garamond', serif",
      position:"relative",
      overflow:"hidden",
    }}>
      <StarField />
      <FloatingPetals />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Playfair+Display:wght@700;900&display=swap');
        @keyframes petalFall { 0%{transform:translateY(-30px) rotate(0deg);opacity:0.8} 100%{transform:translateY(110vh) rotate(720deg);opacity:0} }
        @keyframes starPulse { from{opacity:0.2;transform:scale(0.8)} to{opacity:0.9;transform:scale(1.2)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 30px #f9a8d4,0 0 60px #e879f9} 50%{box-shadow:0 0 50px #f9a8d4,0 0 100px #e879f9} }
        @keyframes floatUp { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-140px) scale(0.5);opacity:0} }
        @keyframes shimmer { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes fadeSlideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes msgFade { 0%{opacity:0;transform:translateY(10px)} 15%,85%{opacity:1;transform:translateY(0)} 100%{opacity:0;transform:translateY(-10px)} }
        @keyframes borderGlow { 0%,100%{border-color:rgba(249,168,212,0.4)} 50%{border-color:rgba(232,121,249,0.9)} }
        @keyframes heartBeat { 0%,100%{transform:scale(1)} 30%{transform:scale(1.35)} 60%{transform:scale(0.9)} }
        .photo-card { transition: transform 0.4s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s; }
        .photo-card:hover { transform: scale(1.03) rotate(-1deg) !important; box-shadow: 0 20px 60px rgba(249,168,212,0.4) !important; }
        
        /* Responsive Layout Classes */
        .main-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          width: 100%;
        }
        .content-grid {
          display: flex;
          flex-direction: column;
          gap: 40px;
          width: 100%;
          align-items: center;
        }
        .gallery-col {
          width: 100%;
          max-width: 500px;
        }
        .info-col {
          width: 100%;
          max-width: 500px;
        }
        @media (min-width: 960px) {
          .content-grid {
            flex-direction: row;
            align-items: flex-start;
            justify-content: center;
            gap: 60px;
          }
          .gallery-col {
            flex: 1;
            max-width: 500px;
            position: sticky;
            top: 40px;
          }
          .info-col {
            flex: 1;
            max-width: 550px;
          }
        }
      `}</style>

      <div className="main-container">

        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:48, animation:"fadeSlideUp 0.8s ease forwards" }}>
          <div style={{ fontSize:56, marginBottom:12 }}>👑</div>
          <h1 style={{
            fontFamily:"'Playfair Display', serif",
            fontSize:"clamp(3rem,8vw,5rem)",
            background:"linear-gradient(135deg,#fde68a,#f9a8d4,#e9d5ff)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            margin:0, lineHeight:1.1, letterSpacing:"-1px",
          }}>
            Happy Birthday<br/>Kidu
          </h1>
          <div style={{ color:"#e9d5ff", fontSize:18, marginTop:12, fontStyle:"italic", opacity:0.8 }}>
            🌸 A friend for 7 beautiful years 🌸
          </div>
        </div>

        {/* Rotating message */}
        <div style={{
          textAlign:"center", marginBottom:48,
          minHeight:70, display:"flex", alignItems:"center", justifyContent:"center",
        }}>
          <div key={msgIdx} style={{
            fontFamily:"'Playfair Display', serif",
            fontSize:"clamp(1.2rem,4vw,1.8rem)",
            color:"#f9a8d4",
            textShadow:"0 0 20px rgba(249,168,212,0.6)",
            animation:"msgFade 3s ease forwards",
          }}>
            {messages[msgIdx]}
          </div>
        </div>

        <div className="content-grid">
          {/* Photo gallery */}
          <div className="gallery-col" style={{ animation:"fadeSlideUp 1s 0.3s ease both" }}>
            <div style={{
              background:"rgba(255,255,255,0.04)",
              border:"1px solid rgba(249,168,212,0.25)",
              borderRadius:24,
              padding:20,
              animation:"borderGlow 3s ease-in-out infinite",
            }}>
              {/* Main photo */}
              <div
                className="photo-card"
                style={{
                  borderRadius:18,
                  overflow:"hidden",
                  marginBottom:16,
                  border:"2px solid rgba(249,168,212,0.4)",
                  boxShadow:"0 8px 40px rgba(249,168,212,0.2)",
                  cursor:"pointer",
                  aspectRatio:"3/4",
                }}
                onClick={() => setPhotoIdx(p => (p+1) % photos.length)}
              >
                <img
                  src={photos[photoIdx]}
                  style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                  alt="Kidu"
                />
              </div>

              {/* Thumbnail dots */}
              <div style={{ display:"flex", gap:10, justifyContent:"center", marginBottom:12 }}>
                {photos.map((p, i) => (
                  <div
                    key={i}
                    onClick={() => setPhotoIdx(i)}
                    style={{
                      width:52, height:52, borderRadius:12, overflow:"hidden",
                      border:`2px solid ${i===photoIdx ? "#f9a8d4" : "rgba(255,255,255,0.1)"}`,
                      cursor:"pointer", transition:"border-color 0.3s",
                      flexShrink:0,
                    }}
                  >
                    <img src={p} style={{ width:"100%", height:"100%", objectFit:"cover" }} alt="" />
                  </div>
                ))}
              </div>

              <div style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:13, fontFamily:"sans-serif", marginTop: 8 }}>
                tap photo to switch ✨
              </div>
            </div>
          </div>

          <div className="info-col">
            {/* Message card */}
            <div style={{
              background:"rgba(249,168,212,0.07)",
              border:"1px solid rgba(249,168,212,0.2)",
              borderRadius:20, padding:"28px 24px",
              marginBottom:28,
              animation:"fadeSlideUp 1s 0.5s ease both",
            }}>
              <div style={{
                fontFamily:"'Playfair Display', serif",
                fontSize:22, color:"#fde68a", marginBottom:14, textAlign:"center",
              }}>
                💌 From Your Friend
              </div>
              <p style={{
                color:"rgba(255,255,255,0.85)", fontSize:17, lineHeight:1.8,
                margin:0, textAlign:"center", fontStyle:"italic",
              }}>
                "Kidu, it has been 7 years since I got to call you my friend, and I still can't believe how lucky I am. I have seen you face hard days and come out stronger every single time. You are one of the most genuine, kind, and strong people I have ever known. I am so grateful to have you in my life. Happy Birthday, my dear friend — you deserve all the happiness today and always. 🌸🎂"
              </p>
            </div>

            {/* Traits */}
            <div style={{
              display:"grid", gridTemplateColumns:"1fr 1fr",
              gap:12, marginBottom:28,
              animation:"fadeSlideUp 1s 0.7s ease both",
            }}>
              {[
                {icon:"💪", label:"Strongest"},
                {icon:"🌸", label:"Kind"},
                {icon:"✨", label:"Genuine"},
                {icon:"👑", label:"Wonderful"},
              ].map((t,i) => (
                <div key={i} style={{
                  background:"rgba(255,255,255,0.05)",
                  border:"1px solid rgba(249,168,212,0.15)",
                  borderRadius:16, padding:"18px 12px",
                  textAlign:"center",
                  transition:"transform 0.2s, background 0.2s",
                }}
                onMouseEnter={e=>{e.currentTarget.style.background="rgba(249,168,212,0.12)";e.currentTarget.style.transform="translateY(-4px)"}}
                onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,0.05)";e.currentTarget.style.transform="translateY(0)"}}
                >
                  <div style={{ fontSize:32, marginBottom:6 }}>{t.icon}</div>
                  <div style={{ color:"#f9a8d4", fontFamily:"'Playfair Display', serif", fontSize:16 }}>{t.label}</div>
                </div>
              ))}
            </div>

            {/* Like button with floating hearts */}
            <div style={{ textAlign:"center", marginBottom:28, position:"relative", animation:"fadeSlideUp 1s 0.9s ease both" }}>
              {hearts.map(h => (
                <div key={h.id} style={{
                  position:"absolute",
                  left:`${h.x}%`,
                  bottom:40,
                  fontSize:22,
                  animation:`floatUp 1.8s ${h.delay}s ease forwards`,
                  pointerEvents:"none",
                }}>❤️</div>
              ))}
              <button
                onClick={handleLike}
                style={{
                  background: liked
                    ? "linear-gradient(135deg,#f43f5e,#e879f9)"
                    : "rgba(255,255,255,0.08)",
                  border:`2px solid ${liked?"#f43f5e":"rgba(249,168,212,0.3)"}`,
                  borderRadius:99, padding:"14px 36px",
                  color:"white", fontSize:18, cursor:"pointer",
                  fontFamily:"'Playfair Display', serif",
                  letterSpacing:0.5,
                  transition:"all 0.3s",
                  animation: liked ? "heartBeat 0.6s ease" : "none",
                  boxShadow: liked ? "0 8px 30px rgba(244,63,94,0.4)" : "none",
                }}
              >
                {liked ? "❤️" : "🤍"} Show Some Love  ·  {likeCount}
              </button>
            </div>

            {/* Wish button */}
            <div style={{ textAlign:"center", animation:"fadeSlideUp 1s 1.1s ease both" }}>
              <button
                onClick={() => setShowWish(w=>!w)}
                style={{
                  background:"linear-gradient(135deg,#fde68a,#f9a8d4)",
                  backgroundSize:"200% 200%",
                  border:"none", borderRadius:99,
                  padding:"16px 40px",
                  fontFamily:"'Playfair Display', serif",
                  fontSize:17, color:"#1a0530", cursor:"pointer",
                  letterSpacing:0.5,
                  boxShadow:"0 8px 32px rgba(253,230,138,0.35)",
                  animation:"shimmer 3s ease infinite",
                  width:"100%",
                }}
              >
                🎂 {showWish ? "Hide Birthday Wish" : "Reveal Birthday Wish"}
              </button>

              {showWish && (
                <div style={{
                  marginTop:20,
                  background:"rgba(253,230,138,0.08)",
                  border:"1px solid rgba(253,230,138,0.3)",
                  borderRadius:20, padding:"24px 20px",
                  animation:"fadeSlideUp 0.5s ease forwards",
                }}>
                  <div style={{ fontSize:40, marginBottom:12 }}>🎉🎂🎉</div>
                  <div style={{
                    fontFamily:"'Playfair Display', serif",
                    fontSize:20, color:"#fde68a",
                    lineHeight:1.6,
                  }}>
                    I hope this year brings you everything you have been working so hard for. You deserve good things, peaceful days, and moments that make you genuinely happy. Thank you for being such a wonderful friend for all these years. I am truly glad I know you, Kidu. 🌙⭐
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign:"center", marginTop:60, color:"rgba(255,255,255,0.2)", fontSize:14, fontFamily:"sans-serif" }}>
          Made with love, from your friend 💜
        </div>
      </div>
    </div>
  );
}
