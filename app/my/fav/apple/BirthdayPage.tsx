// "use client";

// import { useEffect, useState, useRef } from "react";

// // Types
// interface Particle {
//   id: number;
//   x: number;
//   y: number;
//   size: number;
//   color: string;
//   speedX: number;
//   speedY: number;
//   opacity: number;
//   rotation: number;
//   rotationSpeed: number;
//   type: "heart" | "star" | "petal" | "circle";
// }

// interface FloatingItem {
//   id: number;
//   x: number;
//   delay: number;
//   duration: number;
//   size: number;
//   type: "balloon" | "butterfly" | "sparkle";
//   color: string;
// }

// const COLORS = ["#FF6B9D", "#FFB3D1", "#FF85B3", "#FFC0CB", "#FFD700", "#FF69B4", "#DA70D6", "#EE82EE"];

// function randomBetween(a: number, b: number) {
//   return a + Math.random() * (b - a);
// }

// function generateParticle(id: number): Particle {
//   const types: Particle["type"][] = ["heart", "star", "petal", "circle"];
//   return {
//     id,
//     x: randomBetween(0, 100),
//     y: randomBetween(-20, 100),
//     size: randomBetween(8, 22),
//     color: COLORS[Math.floor(Math.random() * COLORS.length)],
//     speedX: randomBetween(-0.3, 0.3),
//     speedY: randomBetween(0.2, 0.7),
//     opacity: randomBetween(0.4, 1),
//     rotation: randomBetween(0, 360),
//     rotationSpeed: randomBetween(-2, 2),
//     type: types[Math.floor(Math.random() * types.length)],
//   };
// }

// function ParticleShape({ p }: { p: Particle }) {
//   if (p.type === "heart") {
//     return (
//       <span style={{ color: p.color, fontSize: p.size }}>♥</span>
//     );
//   }
//   if (p.type === "star") {
//     return <span style={{ color: p.color, fontSize: p.size }}>✦</span>;
//   }
//   if (p.type === "petal") {
//     return <span style={{ color: p.color, fontSize: p.size }}>🌸</span>;
//   }
//   return (
//     <span
//       style={{
//         display: "inline-block",
//         width: p.size,
//         height: p.size,
//         borderRadius: "50%",
//         background: p.color,
//         opacity: 0.7,
//       }}
//     />
//   );
// }

// export default function BirthdayPage() {
//   const [particles, setParticles] = useState<Particle[]>([]);
//   const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);
//   const [revealed, setRevealed] = useState(false);
//   const [letterOpen, setLetterOpen] = useState(false);
//   const [confettiBurst, setConfettiBurst] = useState(false);
//   const animRef = useRef<number | null>(null);
//   const particlesRef = useRef<Particle[]>([]);

//   useEffect(() => {
//     // Init particles
//     const initial = Array.from({ length: 40 }, (_, i) => generateParticle(i));
//     setParticles(initial);
//     particlesRef.current = initial;

//     // Init floating items
//     const items: FloatingItem[] = [
//       ...Array.from({ length: 5 }, (_, i) => ({
//         id: i,
//         x: randomBetween(5, 90),
//         delay: randomBetween(0, 4),
//         duration: randomBetween(6, 10),
//         size: randomBetween(30, 55),
//         type: "balloon" as const,
//         color: COLORS[i % COLORS.length],
//       })),
//       ...Array.from({ length: 4 }, (_, i) => ({
//         id: i + 5,
//         x: randomBetween(5, 90),
//         delay: randomBetween(0, 3),
//         duration: randomBetween(4, 7),
//         size: randomBetween(18, 30),
//         type: "butterfly" as const,
//         color: COLORS[(i + 2) % COLORS.length],
//       })),
//     ];
//     setFloatingItems(items);

//     // Reveal animation
//     setTimeout(() => setRevealed(true), 300);

//     // Animate particles
//     let frame = 0;
//     const animate = () => {
//       frame++;
//       if (frame % 2 === 0) {
//         particlesRef.current = particlesRef.current.map((p) => {
//           let ny = p.y + p.speedY;
//           let nx = p.x + p.speedX;
//           if (ny > 110) {
//             ny = -10;
//             nx = randomBetween(0, 100);
//           }
//           if (nx < 0) nx = 100;
//           if (nx > 100) nx = 0;
//           return {
//             ...p,
//             y: ny,
//             x: nx,
//             rotation: p.rotation + p.rotationSpeed,
//           };
//         });
//         setParticles([...particlesRef.current]);
//       }
//       animRef.current = requestAnimationFrame(animate);
//     };
//     animRef.current = requestAnimationFrame(animate);
//     return () => {
//       if (animRef.current) cancelAnimationFrame(animRef.current);
//     };
//   }, []);

//   const handleOpen = () => {
//     setLetterOpen(true);
//     setConfettiBurst(true);
//     setTimeout(() => setConfettiBurst(false), 2000);
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Dancing+Script:wght@400;700&family=Lato:wght@300;400&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #ffe0f0 0%, #ffd6e8 30%, #ffe8f5 60%, #fff0fa 100%);
//           overflow-x: hidden;
//         }

//         .page {
//           min-height: 100vh;
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           overflow: hidden;
//           font-family: 'Lato', sans-serif;
//         }

//         /* Mesh background */
//         .mesh-bg {
//           position: fixed;
//           inset: 0;
//           z-index: 0;
//           pointer-events: none;
//           background:
//             radial-gradient(ellipse at 20% 20%, rgba(255,182,193,0.5) 0%, transparent 55%),
//             radial-gradient(ellipse at 80% 10%, rgba(218,112,214,0.25) 0%, transparent 50%),
//             radial-gradient(ellipse at 60% 80%, rgba(255,105,180,0.2) 0%, transparent 55%),
//             radial-gradient(ellipse at 10% 80%, rgba(255,215,0,0.15) 0%, transparent 40%);
//         }

//         /* Particles */
//         .particle {
//           position: fixed;
//           pointer-events: none;
//           z-index: 1;
//           transition: none;
//           will-change: transform;
//           line-height: 1;
//         }

//         /* Floating balloons */
//         .float-item {
//           position: fixed;
//           bottom: -80px;
//           pointer-events: none;
//           z-index: 2;
//           animation: floatUp linear infinite;
//         }

//         @keyframes floatUp {
//           0% { transform: translateY(0) rotate(-8deg); opacity: 0.85; }
//           50% { transform: translateY(-50vh) rotate(8deg); opacity: 0.9; }
//           100% { transform: translateY(-110vh) rotate(-5deg); opacity: 0; }
//         }

//         /* Main content */
//         .content {
//           position: relative;
//           z-index: 10;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 40px 20px 60px;
//           opacity: 0;
//           transform: translateY(40px) scale(0.96);
//           transition: opacity 1.1s cubic-bezier(.22,1,.36,1), transform 1.1s cubic-bezier(.22,1,.36,1);
//         }
//         .content.revealed {
//           opacity: 1;
//           transform: translateY(0) scale(1);
//         }

//         /* Title */
//         .title-wrap {
//           text-align: center;
//           margin-bottom: 10px;
//         }
//         .happy {
//           font-family: 'Dancing Script', cursive;
//           font-size: clamp(2.2rem, 7vw, 4.5rem);
//           color: #c0336e;
//           letter-spacing: 2px;
//           display: block;
//           animation: fadeSlideDown 1s 0.3s both;
//           text-shadow: 0 2px 16px rgba(192,51,110,0.18);
//         }
//         .birthday {
//           font-family: 'Playfair Display', serif;
//           font-size: clamp(3rem, 11vw, 7rem);
//           font-weight: 700;
//           font-style: italic;
//           background: linear-gradient(90deg, #e0337a, #da70d6, #FF6B9D, #ffb3d1);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           line-height: 1.1;
//           animation: fadeSlideDown 1s 0.5s both;
//           letter-spacing: -1px;
//         }
//         .name-line {
//           font-family: 'Dancing Script', cursive;
//           font-size: clamp(1.6rem, 5vw, 2.8rem);
//           color: #b8006c;
//           margin-top: 4px;
//           animation: fadeSlideDown 1s 0.7s both;
//         }

//         @keyframes fadeSlideDown {
//           from { opacity: 0; transform: translateY(-28px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         /* Cake */
//         .cake-wrap {
//           margin: 24px 0 18px;
//           animation: floatBounce 3s ease-in-out infinite, fadeSlideDown 1s 0.9s both;
//         }
//         @keyframes floatBounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-12px); }
//         }
//         .cake-emoji {
//           font-size: clamp(70px, 14vw, 120px);
//           filter: drop-shadow(0 8px 24px rgba(218,112,214,0.35));
//           display: block;
//           text-align: center;
//         }

//         /* Sparkle row */
//         .sparkles {
//           display: flex;
//           gap: 12px;
//           font-size: 1.6rem;
//           margin-bottom: 10px;
//           animation: fadeSlideDown 1s 1s both;
//         }
//         .sparkle {
//           animation: sparkleAnim 1.5s ease-in-out infinite;
//         }
//         .sparkle:nth-child(2) { animation-delay: 0.3s; }
//         .sparkle:nth-child(3) { animation-delay: 0.6s; }
//         .sparkle:nth-child(4) { animation-delay: 0.9s; }
//         @keyframes sparkleAnim {
//           0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
//           50% { transform: scale(1.4) rotate(20deg); opacity: 0.7; }
//         }

//         /* Letter envelope */
//         .envelope-wrap {
//           margin-top: 28px;
//           animation: fadeSlideDown 1s 1.1s both;
//         }
//         .envelope-btn {
//           background: linear-gradient(135deg, #e0337a, #da70d6);
//           border: none;
//           border-radius: 50px;
//           padding: 16px 40px;
//           font-family: 'Dancing Script', cursive;
//           font-size: 1.5rem;
//           color: #fff;
//           cursor: pointer;
//           box-shadow: 0 8px 32px rgba(218,112,214,0.45), 0 2px 8px rgba(0,0,0,0.1);
//           transition: transform 0.18s, box-shadow 0.18s;
//           letter-spacing: 1px;
//         }
//         .envelope-btn:hover {
//           transform: translateY(-3px) scale(1.04);
//           box-shadow: 0 14px 40px rgba(218,112,214,0.55);
//         }

//         /* Letter modal */
//         .overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(255,200,230,0.55);
//           backdrop-filter: blur(8px);
//           z-index: 100;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           animation: fadeIn 0.4s both;
//           padding: 20px;
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//         .letter {
//           background: linear-gradient(145deg, #fff8fc, #fff0f8, #fff5fb);
//           border-radius: 24px;
//           padding: clamp(28px, 6vw, 52px) clamp(24px, 5vw, 48px);
//           max-width: 520px;
//           width: 100%;
//           box-shadow: 0 32px 80px rgba(192,51,110,0.22), 0 2px 16px rgba(0,0,0,0.06);
//           position: relative;
//           animation: letterReveal 0.6s cubic-bezier(.22,1,.36,1) both;
//           border: 2px solid rgba(255,150,200,0.35);
//           text-align: center;
//         }
//         @keyframes letterReveal {
//           from { opacity: 0; transform: scale(0.7) rotate(-5deg); }
//           to { opacity: 1; transform: scale(1) rotate(0deg); }
//         }
//         .letter-close {
//           position: absolute;
//           top: 14px;
//           right: 18px;
//           background: none;
//           border: none;
//           font-size: 1.5rem;
//           color: #c0336e;
//           cursor: pointer;
//           line-height: 1;
//           opacity: 0.7;
//           transition: opacity 0.15s, transform 0.15s;
//         }
//         .letter-close:hover { opacity: 1; transform: rotate(90deg) scale(1.2); }
//         .letter-icon { font-size: 3rem; margin-bottom: 12px; }
//         .letter-title {
//           font-family: 'Dancing Script', cursive;
//           font-size: clamp(1.8rem, 5vw, 2.6rem);
//           color: #c0336e;
//           margin-bottom: 18px;
//         }
//         .letter-body {
//           font-family: 'Playfair Display', serif;
//           font-size: clamp(1rem, 2.5vw, 1.15rem);
//           color: #7a3050;
//           line-height: 1.85;
//           font-style: italic;
//         }
//         .letter-sig {
//           font-family: 'Dancing Script', cursive;
//           font-size: 1.5rem;
//           color: #e0337a;
//           margin-top: 22px;
//         }
//         .letter-hearts {
//           display: flex;
//           justify-content: center;
//           gap: 6px;
//           margin-top: 12px;
//           font-size: 1.3rem;
//           animation: heartsBeat 1.2s ease-in-out infinite;
//         }
//         @keyframes heartsBeat {
//           0%, 100% { transform: scale(1); }
//           50% { transform: scale(1.18); }
//         }

//         /* Confetti burst */
//         .confetti-piece {
//           position: fixed;
//           z-index: 200;
//           pointer-events: none;
//           animation: confettiFall linear forwards;
//           border-radius: 2px;
//         }
//         @keyframes confettiFall {
//           0% { opacity: 1; transform: translateY(0) rotate(0deg); }
//           100% { opacity: 0; transform: translateY(60vh) rotate(720deg); }
//         }

//         /* Decorative rings */
//         .ring {
//           position: fixed;
//           border-radius: 50%;
//           border: 2px solid rgba(218,112,214,0.18);
//           pointer-events: none;
//           animation: ringPulse 4s ease-in-out infinite;
//         }
//         @keyframes ringPulse {
//           0%, 100% { transform: scale(1); opacity: 0.5; }
//           50% { transform: scale(1.08); opacity: 0.2; }
//         }

//         /* Bottom message */
//         .bottom-msg {
//           margin-top: 30px;
//           font-family: 'Playfair Display', serif;
//           font-style: italic;
//           font-size: clamp(0.95rem, 2.5vw, 1.15rem);
//           color: #c0336e;
//           opacity: 0.75;
//           text-align: center;
//           animation: fadeSlideDown 1s 1.3s both;
//           letter-spacing: 0.3px;
//         }

//         /* Flower decorations */
//         .flowers {
//           display: flex;
//           gap: 10px;
//           font-size: clamp(1.4rem, 4vw, 2rem);
//           margin-top: 18px;
//           animation: fadeSlideDown 1s 1.2s both;
//         }
//         .flower {
//           animation: flowerSway 2.5s ease-in-out infinite;
//         }
//         .flower:nth-child(2) { animation-delay: 0.5s; }
//         .flower:nth-child(3) { animation-delay: 1s; }
//         .flower:nth-child(4) { animation-delay: 1.5s; }
//         .flower:nth-child(5) { animation-delay: 2s; }
//         @keyframes flowerSway {
//           0%, 100% { transform: rotate(-10deg) scale(1); }
//           50% { transform: rotate(10deg) scale(1.15); }
//         }
//       `}</style>

//       <div className="page">
//         {/* Mesh bg */}
//         <div className="mesh-bg" />

//         {/* Decorative rings */}
//         <div className="ring" style={{ width: 320, height: 320, top: "-80px", left: "-80px" }} />
//         <div className="ring" style={{ width: 200, height: 200, bottom: "10%", right: "-50px", animationDelay: "2s" }} />
//         <div className="ring" style={{ width: 140, height: 140, top: "30%", right: "5%", animationDelay: "1s" }} />

//         {/* Floating particles */}
//         {particles.map((p) => (
//           <div
//             key={p.id}
//             className="particle"
//             style={{
//               left: `${p.x}%`,
//               top: `${p.y}%`,
//               opacity: p.opacity,
//               transform: `rotate(${p.rotation}deg)`,
//             }}
//           >
//             <ParticleShape p={p} />
//           </div>
//         ))}

//         {/* Floating balloons & butterflies */}
//         {floatingItems.map((item) => (
//           <div
//             key={item.id}
//             className="float-item"
//             style={{
//               left: `${item.x}%`,
//               animationDuration: `${item.duration}s`,
//               animationDelay: `${item.delay}s`,
//               fontSize: item.size,
//             }}
//           >
//             {item.type === "balloon" ? "🎈" : "🦋"}
//           </div>
//         ))}

//         {/* Confetti burst */}
//         {confettiBurst &&
//           Array.from({ length: 38 }).map((_, i) => {
//             const left = randomBetween(20, 80);
//             const duration = randomBetween(0.9, 1.8);
//             const delay = randomBetween(0, 0.5);
//             const size = randomBetween(8, 18);
//             const color = COLORS[i % COLORS.length];
//             return (
//               <div
//                 key={i}
//                 className="confetti-piece"
//                 style={{
//                   left: `${left}%`,
//                   top: `${randomBetween(10, 30)}%`,
//                   width: size,
//                   height: size * 0.5,
//                   background: color,
//                   animationDuration: `${duration}s`,
//                   animationDelay: `${delay}s`,
//                 }}
//               />
//             );
//           })}

//         {/* Main Content */}
//         <div className={`content ${revealed ? "revealed" : ""}`}>
//           <div className="title-wrap">
//             <span className="happy">Happy</span>
//             <div className="birthday">Birthday!</div>
//             <div className="name-line">My Favorite Apple 💕</div>
//           </div>

//           <div className="sparkles">
//             <span className="sparkle">✨</span>
//             <span className="sparkle">🌸</span>
//             <span className="sparkle">✨</span>
//             <span className="sparkle">🌸</span>
//             <span className="sparkle">✨</span>
//           </div>

//           <div className="cake-wrap">
//             <span className="cake-emoji">🎂</span>
//           </div>

//           <div className="flowers">
//             <span className="flower">🌷</span>
//             <span className="flower">🌺</span>
//             <span className="flower">🌸</span>
//             <span className="flower">🌺</span>
//             <span className="flower">🌷</span>
//           </div>

//           <div className="envelope-wrap">
//             <button className="envelope-btn" onClick={handleOpen}>
//               💌 Open Your Wish
//             </button>
//           </div>

//           <p className="bottom-msg">
//           I really enjoyed talking with you over the past few days! 🎀
//           </p>
//         </div>

//         {/* Letter Modal */}
//         {letterOpen && (
//           <div className="overlay" onClick={() => setLetterOpen(false)}>
//             <div className="letter" onClick={(e) => e.stopPropagation()}>
//               <button className="letter-close" onClick={() => setLetterOpen(false)}>✕</button>
//               <div className="letter-icon">💌</div>
//               <div className="letter-title">My Sweetest Birthday Girl</div>
//               <p className="letter-body">
//                 On this beautiful day, I just want to say, may God fulfill all your wishes &
//                 I hope your mom gets well soon. sending strength to both of you 🙏
//                 <br /><br />
//                 I just wanted to take a moment to tell you how special you are. 
//                 The way you carry so much love in your heart, 
//                 even after everything you`ve been through, it`s honestly something rare 💎🌸.
//                 <br /><br />
//                 May this year give you more peace, more happiness, and many moments where you feel truly light inside ✨
//               </p>
//               <div className="letter-sig">Forever Friend 💕</div>
//               <div className="letter-hearts">
//                 <span>♥</span><span>♥</span><span>♥</span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }
