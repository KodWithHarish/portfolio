"use client";

import { useEffect, useState, useRef, useCallback } from "react";

/* ─── Unsplash photo sets (romantic / dreamy / feminine) ─── */
const PHOTOS = [
  {
    url: "https://hips.hearstapps.com/hmg-prod/images/close-up-of-tulips-blooming-in-field-royalty-free-image-1584131603.jpg?crop=0.83653xw:1xh;center,top&resize=1200:*",
    caption: "Every flower blooms for you 🌸",
  },
  {
    url: "https://img.freepik.com/premium-photo/serene-image-person-sitting-alone-bench-edge-quiet-lake-surrounded-by-forest_935074-34573.jpg",
    caption: "Your peaceful songs 🤍",
  },
  {
    url: "https://media.istockphoto.com/id/624676526/photo/bright-rainbow-in-the-sky.jpg?s=612x612&w=0&k=20&c=oEdWexkhN8FuLR8NlMM86ldCEr9QEYgqsyy0BYtg894=",
    caption: "Kindness as big as the sky 💕",
  },
  {
    url: "https://marketplace.canva.com/Pk_Vc/MAFsWnPk_Vc/1/tl/canva-red-apple-fruit-MAFsWnPk_Vc.png",
    caption: "A day as magical as you ✨",
  },
  {
    url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80",
    caption: "Sweet as birthday cake 🎂",
  },
  {
    url: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/1302/843476/1000w_q95.jpg",
    caption: "You deserve the world 🎀",
  },
];

const WISHES = [
  "I Love your smile & your songs makes my day more beautiful.",
  "You are strong enough to do anything you set your mind to. I believe in you.",
  "Onces again i want to say you are a 💎🤍",
  "And now I`m afraid of losing you too, because become so precious to me.",
];

/* ─── Glitter canvas ─── */
interface Glitter {
  x: number; y: number; vx: number; vy: number;
  size: number; color: string; alpha: number; decay: number;
}

const GLITTER_COLORS = [
  "#FFD700","#FF6BB0","#DA70D6","#FFB3D1","#FF85B3",
  "#FFF0A0","#FF69B4","#EE82EE","#FFFACD","#FF1493",
];

function useGlitterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glitters = useRef<Glitter[]>([]);
  const raf = useRef<number>(0);

  const spawn = useCallback((x: number, y: number, count = 12) => {
    for (let i = 0; i < count; i++) {
      glitters.current.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6 - 2,
        size: Math.random() * 5 + 2,
        color: GLITTER_COLORS[Math.floor(Math.random() * GLITTER_COLORS.length)],
        alpha: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ambientInterval = setInterval(() => {
      spawn(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.6, 4);
    }, 300);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      glitters.current = glitters.current.filter(g => g.alpha > 0);
      for (const g of glitters.current) {
        ctx.save();
        ctx.globalAlpha = g.alpha;
        ctx.fillStyle = g.color;
        ctx.shadowColor = g.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        const s = g.size;
        ctx.translate(g.x, g.y);
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          ctx.moveTo(0, 0);
          ctx.lineTo(s * 0.4, s * 0.4);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.4, s * 0.4);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        g.x += g.vx;
        g.y += g.vy;
        g.vy += 0.08;
        g.alpha -= g.decay;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf.current);
      clearInterval(ambientInterval);
      window.removeEventListener("resize", resize);
    };
  }, [spawn]);

  return { canvasRef, spawn };
}

/* ─── 3D tilt card ─── */
function TiltCard({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.04)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(800px) rotateY(0) rotateX(0) scale(1)";
  };

  return (
    <div ref={ref} className={className} style={{ ...style, transition: "transform 0.15s ease", willChange: "transform" }}
      onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

/* ─── Photo card ─── */
function PhotoCard({ photo, index, spawn }: {
  photo: typeof PHOTOS[0]; index: number;
  spawn: (x: number, y: number, count?: number) => void;
}) {
  const [liked, setLiked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleLike = () => {
    setLiked(l => !l);
    if (ref.current) {
      const r = ref.current.getBoundingClientRect();
      spawn(r.left + r.width / 2, r.top + r.height / 2, 20);
    }
  };

  return (
    <TiltCard className="photo-card" style={{ animationDelay: `${index * 0.15}s` }}>
      <div ref={ref} className="photo-inner">
        <div className="photo-img-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.url} alt={photo.caption} className="photo-img" loading="lazy" />
          <div className="photo-shimmer" />
        </div>
        <div className="photo-footer">
          <p className="photo-caption">{photo.caption}</p>
          <button className={`like-btn ${liked ? "liked" : ""}`} onClick={handleLike}>
            {liked ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </TiltCard>
  );
}

/* ─── Typewriter ─── */
function Typewriter({ texts }: { texts: string[] }) {
  const [idx, setIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), 55);
    } else if (!deleting && display.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 28);
    } else if (deleting && display.length === 0) {
      setDeleting(false);
      setIdx((idx + 1) % texts.length);
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, texts]);

  return (
    <span className="typewriter">
      {display}<span className="cursor">|</span>
    </span>
  );
}

/* ─── Floating petal ─── */
interface Petal {
  id: number; left: number; delay: number; duration: number;
  size: number; emoji: string; drift: number;
}

/* ─── Main page ─── */
export default function BirthdayPage() {
  const { canvasRef, spawn } = useGlitterCanvas();
  const [stage, setStage] = useState<"intro" | "main" | "letter">("intro");
  const [petals, setPetals] = useState<Petal[]>([]);
  const [wishIndex, setWishIndex] = useState(0);
  const [letterVisible, setLetterVisible] = useState(false);

  useEffect(() => {
    const petalEmojis = ["🌸", "🌺", "🌷", "💮", "🌼", "✿"];
    setPetals(Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      size: 14 + Math.random() * 18,
      emoji: petalEmojis[Math.floor(Math.random() * petalEmojis.length)],
      drift: (Math.random() - 0.5) * 120,
    })));
    setTimeout(() => setStage("main"), 3200);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent) => spawn(e.clientX, e.clientY, 16);
  const nextWish = () => setWishIndex(i => (i + 1) % WISHES.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Great+Vibes&family=Josefin+Sans:wght@100;300;400&display=swap');

        :root {
          --rose: #e8306a;
          --blush: #ffd6e8;
          --petal: #ffb3d4;
          --gold: #d4a843;
          --cream: #fff8f4;
          --deep: #7a1a40;
          --lavender: #d8a0c8;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        body {
          background: var(--cream);
          font-family: 'Josefin Sans', sans-serif;
          overflow-x: hidden;
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ctext y='20' font-size='20'%3E✿%3C/text%3E%3C/svg%3E") 12 12, auto;
        }

        .glitter-canvas {
          position: fixed; inset: 0; z-index: 999; pointer-events: none;
        }
        .click-layer {
          position: fixed; inset: 0; z-index: 5; cursor: inherit;
        }

        /* Intro */
        .intro {
          position: fixed; inset: 0; z-index: 200;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          background: linear-gradient(145deg, #1a0010 0%, #3a0830 50%, #1a0010 100%);
          transition: opacity 0.9s ease, visibility 0.9s ease;
        }
        .intro.gone { opacity: 0; visibility: hidden; pointer-events: none; }
        .intro-rose { font-size: 6rem; animation: roseSpin 2s ease-out forwards; }
        @keyframes roseSpin {
          0% { transform: scale(0) rotate(-180deg); opacity: 0; }
          70% { transform: scale(1.2) rotate(10deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
        .intro-text {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(2.5rem, 8vw, 5rem);
          color: #ffb3d4; text-align: center; margin-top: 16px;
          animation: fadeUp 1.2s 0.8s both;
          text-shadow: 0 0 40px rgba(255,105,180,0.6);
        }
        .intro-sub {
          font-family: 'Josefin Sans', sans-serif;
          font-weight: 100; letter-spacing: 0.4em; font-size: 0.75rem;
          color: rgba(255,179,212,0.6); margin-top: 12px;
          text-transform: uppercase; animation: fadeUp 1.2s 1.3s both;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* BG */
        .bg {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background:
            radial-gradient(ellipse at 15% 15%, rgba(232,48,106,0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 20%, rgba(212,168,67,0.1) 0%, transparent 45%),
            radial-gradient(ellipse at 50% 80%, rgba(216,160,200,0.15) 0%, transparent 50%),
            linear-gradient(170deg, #fff8f4 0%, #fff0f8 40%, #fff4fe 70%, #fff8f0 100%);
        }
        .bg-grid {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(232,48,106,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,48,106,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* Petals */
        .petal {
          position: fixed; top: -60px; pointer-events: none; z-index: 3;
          animation: petalFall linear infinite; will-change: transform;
        }
        @keyframes petalFall {
          0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.9; }
          50%  { opacity: 0.8; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(540deg); opacity: 0; }
        }

        /* Page */
        .page {
          position: relative; z-index: 10;
          min-height: 100vh;
          opacity: 0; transform: translateY(30px);
          transition: opacity 1s ease, transform 1s ease;
          padding-bottom: 80px;
        }
        .page.visible { opacity: 1; transform: translateY(0); }

        /* Hero */
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 40px 20px; position: relative;
        }
        .hero-eyebrow {
          font-family: 'Josefin Sans', sans-serif; font-weight: 100;
          letter-spacing: 0.5em; font-size: 0.7rem; color: var(--rose);
          text-transform: uppercase; margin-bottom: 24px;
          animation: fadeUp 1s 0.2s both;
        }
        .hero-title {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(4rem, 14vw, 9rem);
          line-height: 0.95; animation: fadeUp 1s 0.4s both;
          position: relative;
          background: linear-gradient(135deg, var(--rose), var(--gold), #e870a8, var(--lavender));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: none;
          filter: drop-shadow(0 4px 24px rgba(232,48,106,0.3));
        }
        .hero-sub {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: clamp(1.4rem, 4vw, 2.2rem); color: var(--deep);
          margin-top: 8px; animation: fadeUp 1s 0.6s both; letter-spacing: 0.05em;
        }
        .hero-divider {
          width: 120px; height: 1px;
          background: linear-gradient(90deg, transparent, var(--rose), var(--gold), var(--rose), transparent);
          margin: 28px auto; animation: fadeUp 1s 0.8s both;
        }
        .hero-cake {
          font-size: clamp(80px, 15vw, 130px);
          animation: cakeBob 3s ease-in-out infinite, fadeUp 1.2s 1s both;
          filter: drop-shadow(0 16px 32px rgba(232,48,106,0.3));
        }
        @keyframes cakeBob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50%       { transform: translateY(-16px) rotate(2deg); }
        }
        .hero-wish-wrap {
          margin-top: 32px;
          background: rgba(255,255,255,0.7); backdrop-filter: blur(12px);
          border: 1px solid rgba(232,48,106,0.15); border-radius: 100px;
          padding: 14px 32px; animation: fadeUp 1s 1.2s both;
          min-width: 280px; max-width: 90vw;
        }
        .typewriter {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: clamp(0.95rem, 2.5vw, 1.15rem); color: var(--deep);
        }
        .cursor { animation: blink 0.8s step-end infinite; color: var(--rose); }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        .hero-btns {
          display: flex; gap: 16px; flex-wrap: wrap;
          justify-content: center; margin-top: 40px;
          animation: fadeUp 1s 1.4s both;
        }
        .btn-primary {
          background: linear-gradient(135deg, var(--rose), #c0205a);
          color: #fff; border: none; border-radius: 100px;
          padding: 15px 36px; font-family: 'Josefin Sans', sans-serif;
          font-size: 0.8rem; font-weight: 400; letter-spacing: 0.2em;
          text-transform: uppercase; cursor: pointer;
          box-shadow: 0 8px 28px rgba(232,48,106,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-primary:hover {
          transform: translateY(-3px) scale(1.04);
          box-shadow: 0 14px 36px rgba(232,48,106,0.5);
        }
        .btn-secondary {
          background: transparent; color: var(--rose);
          border: 1.5px solid var(--rose); border-radius: 100px;
          padding: 14px 34px; font-family: 'Josefin Sans', sans-serif;
          font-size: 0.8rem; font-weight: 400; letter-spacing: 0.2em;
          text-transform: uppercase; cursor: pointer;
          transition: background 0.2s, color 0.2s, transform 0.2s;
        }
        .btn-secondary:hover { background: var(--rose); color: #fff; transform: translateY(-3px); }

        .scroll-hint {
          margin-top: 60px;
          animation: fadeUp 1s 1.6s both, scrollBounce 2s 2.5s ease-in-out infinite;
          color: rgba(232,48,106,0.5); font-size: 0.65rem;
          letter-spacing: 0.4em; text-transform: uppercase;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(8px); }
        }

        /* Section */
        .section { padding: 80px 24px; max-width: 1100px; margin: 0 auto; }
        .section-label {
          font-family: 'Josefin Sans', sans-serif; font-weight: 100;
          letter-spacing: 0.5em; font-size: 0.65rem; text-transform: uppercase;
          color: var(--rose); margin-bottom: 12px;
          display: flex; align-items: center; gap: 16px;
        }
        .section-label::before, .section-label::after {
          content: ''; flex: 1; height: 1px;
        }
        .section-label::before { background: linear-gradient(90deg, transparent, var(--rose)); }
        .section-label::after  { background: linear-gradient(90deg, var(--rose), transparent); }
        .section-title {
          font-family: 'Cormorant Garamond', serif; font-weight: 300; font-style: italic;
          font-size: clamp(2rem, 5vw, 3.2rem); color: var(--deep);
          text-align: center; margin-bottom: 48px; line-height: 1.2;
        }

        /* Photo grid */
        .photo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }
        .photo-card {
          border-radius: 20px; overflow: hidden;
          animation: cardReveal 0.8s both; cursor: pointer;
        }
        @keyframes cardReveal {
          from { opacity: 0; transform: translateY(30px) scale(0.94); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .photo-inner {
          background: #fff; border-radius: 20px; overflow: hidden;
          box-shadow: 0 8px 32px rgba(232,48,106,0.12), 0 2px 8px rgba(0,0,0,0.06);
          border: 1px solid rgba(255,179,212,0.3);
        }
        .photo-img-wrap { position: relative; overflow: hidden; aspect-ratio: 4/3; }
        .photo-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.5s ease;
        }
        .photo-card:hover .photo-img { transform: scale(1.08); }
        .photo-shimmer {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%, rgba(232,48,106,0.08) 100%);
          pointer-events: none;
        }
        .photo-footer {
          padding: 14px 18px; display: flex;
          align-items: center; justify-content: space-between; gap: 10px;
        }
        .photo-caption {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic; font-size: 0.95rem; color: var(--deep); flex: 1;
        }
        .like-btn {
          background: none; border: none; font-size: 1.4rem;
          cursor: pointer; color: #ddd;
          transition: transform 0.15s, color 0.15s; line-height: 1;
        }
        .like-btn.liked { color: var(--rose); }
        .like-btn:hover { transform: scale(1.3); }

        /* Wishes */
        .wish-stage {
          text-align: center; padding: 60px 24px;
          background: linear-gradient(135deg, rgba(232,48,106,0.06), rgba(216,160,200,0.08));
          border-radius: 32px; border: 1px solid rgba(232,48,106,0.12);
          backdrop-filter: blur(8px); position: relative; overflow: hidden;
        }
        .wish-stage::before {
          content: '♥'; position: absolute; top: -20px; left: 50%;
          transform: translateX(-50%); font-size: 8rem;
          color: rgba(232,48,106,0.04); font-family: serif; pointer-events: none;
        }
        .wish-number {
          font-family: 'Josefin Sans', sans-serif; font-weight: 100;
          font-size: 0.65rem; letter-spacing: 0.4em; text-transform: uppercase;
          color: rgba(232,48,106,0.5); margin-bottom: 20px;
        }
        .wish-text {
          font-family: 'Cormorant Garamond', serif; font-weight: 300; font-style: italic;
          font-size: clamp(1.4rem, 4vw, 2.2rem); color: var(--deep); line-height: 1.5;
          max-width: 600px; margin: 0 auto 32px;
          min-height: 100px; display: flex; align-items: center; justify-content: center;
        }
        .wish-nav { display: flex; gap: 12px; justify-content: center; align-items: center; }
        .wish-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: rgba(232,48,106,0.2); cursor: pointer;
          transition: background 0.2s, transform 0.2s; border: none;
        }
        .wish-dot.active { background: var(--rose); transform: scale(1.4); }

        /* Letter */
        .letter-overlay {
          position: fixed; inset: 0; z-index: 300;
          background: rgba(30, 0, 15, 0.6); backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px; animation: fadeIn 0.4s both;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .letter-card {
          background: linear-gradient(145deg, #fff8f4, #fff0f8);
          border-radius: 28px;
          padding: clamp(32px, 6vw, 56px);
          max-width: 540px; width: 100%;
          box-shadow: 0 40px 100px rgba(232,48,106,0.3), 0 4px 16px rgba(0,0,0,0.08);
          border: 1px solid rgba(232,48,106,0.2);
          position: relative; animation: letterPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both;
          text-align: center;
        }
        @keyframes letterPop {
          from { opacity: 0; transform: scale(0.6) rotate(-8deg); }
          to   { opacity: 1; transform: scale(1) rotate(0); }
        }
        .letter-close {
          position: absolute; top: 16px; right: 20px;
          background: none; border: none; cursor: pointer;
          font-size: 1.1rem; color: rgba(232,48,106,0.4);
          transition: color 0.2s, transform 0.2s;
          font-family: 'Josefin Sans', sans-serif; letter-spacing: 0.05em;
        }
        .letter-close:hover { color: var(--rose); transform: rotate(90deg); }
        .letter-ribbon {
          font-size: 2.8rem; margin-bottom: 16px;
          animation: ribbonSpin 4s linear infinite;
        }
        @keyframes ribbonSpin {
          0%, 100% { transform: rotate(-8deg) scale(1); }
          50%       { transform: rotate(8deg) scale(1.1); }
        }
        .letter-greeting {
          font-family: 'Great Vibes', cursive;
          font-size: clamp(2rem, 6vw, 3rem); color: var(--rose);
          margin-bottom: 20px; text-shadow: 0 2px 12px rgba(232,48,106,0.2);
        }
        .letter-body {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-weight: 300; font-size: clamp(1rem, 2.5vw, 1.15rem);
          color: #5a1030; line-height: 1.9; margin-bottom: 24px;
        }
        .letter-divider {
          width: 80px; height: 1px;
          background: linear-gradient(90deg, transparent, var(--rose), transparent);
          margin: 20px auto;
        }
        .letter-sig { font-family: 'Great Vibes', cursive; font-size: 1.8rem; color: var(--rose); }
        .letter-hearts {
          margin-top: 16px; font-size: 1.4rem;
          display: flex; justify-content: center; gap: 8px;
          animation: heartPulse 1.5s ease-in-out infinite;
        }
        @keyframes heartPulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.15); }
        }

        /* Footer */
        .footer {
          text-align: center; padding: 40px 20px;
          font-family: 'Josefin Sans', sans-serif; font-weight: 100;
          letter-spacing: 0.3em; font-size: 0.65rem; text-transform: uppercase;
          color: rgba(232,48,106,0.4);
        }

        @media (max-width: 600px) {
          .hero-btns { flex-direction: column; align-items: center; }
          .btn-primary, .btn-secondary { width: 100%; max-width: 280px; }
        }
      `}</style>

      {/* Glitter canvas */}
      <canvas ref={canvasRef} className="glitter-canvas" />
      <div className="click-layer" onClick={handleCanvasClick} />

      {/* Intro */}
      <div className={`intro ${stage !== "intro" ? "gone" : ""}`}>
        <div className="intro-rose">🌹</div>
        <div className="intro-text">Birthday Surprise</div>
        <div className="intro-sub">just for you</div>
      </div>

      {/* Background */}
      <div className="bg" />
      <div className="bg-grid" />

      {/* Petals */}
      {petals.map(p => (
        <div key={p.id} className="petal"
          style={{
            left: `${p.left}%`,
            fontSize: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
          } as React.CSSProperties}
        >
          {p.emoji}
        </div>
      ))}

      {/* Main page */}
      <div className={`page ${stage === "main" || stage === "letter" ? "visible" : ""}`}>

        {/* HERO */}
        <section className="hero">
          <div className="hero-eyebrow">✦ My One and Only One You ✦</div>
          <h1 className="hero-title">Happy Birthday</h1>
          <p className="hero-sub">My Favorite Apple</p>
          <div className="hero-divider" />
          <div className="hero-cake">🎂</div>

          <div className="hero-wish-wrap">
            <Typewriter texts={WISHES} />
          </div>

          <div className="hero-btns">
            <button className="btn-primary" onClick={() => {
              setLetterVisible(true);
              setStage("letter");
              spawn(window.innerWidth / 2, window.innerHeight / 2, 40);
            }}>
              💌 Open Your Letter
            </button>
          </div>

          <div className="scroll-hint">
            <span>✦ scroll ✦</span>
            <span style={{ fontSize: "1rem" }}>↓</span>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section className="section" id="gallery">
          <div className="section-label">✿ memories &amp; moments ✿</div>
          <h2 className="section-title">
            Everything beautiful<br />Surrounding reminds me of you
          </h2>
          <div className="photo-grid">
            {PHOTOS.map((photo, i) => (
              <PhotoCard key={i} photo={photo} index={i} spawn={spawn} />
            ))}
          </div>
        </section>

        {/* WISHES CAROUSEL */}
        <section className="section">
          <div className="section-label">✦ from my heart ✦</div>
          <div className="wish-stage">
            {/* <div className="wish-number">wish {wishIndex + 1} of {WISHES.length}</div> */}
            <div className="wish-text">&ldquo;{WISHES[wishIndex]}&rdquo;</div>
            <div className="wish-nav">
              {WISHES.map((_, i) => (
                <button key={i} className={`wish-dot ${i === wishIndex ? "active" : ""}`}
                  onClick={() => setWishIndex(i)} />
              ))}
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 28 }}>
            <button className="btn-primary" onClick={nextWish}>Next ✦</button>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          ✦ &nbsp; made with love, just for you &nbsp; ✦ &nbsp; happy birthday &nbsp; ✦
        </footer>
      </div>

      {/* LETTER MODAL */}
      {letterVisible && (
        <div className="letter-overlay" onClick={() => { setLetterVisible(false); setStage("main"); }}>
          <div className="letter-card" onClick={e => e.stopPropagation()}>
            <button className="letter-close" onClick={() => { setLetterVisible(false); setStage("main"); }}>
              ✕ close
            </button>
            <div className="letter-ribbon">🎀</div>
            <div className="letter-greeting">My Sweetest Birthday Girl</div>
            <p className="letter-body">
              On this beautiful day, I just want to say, may God fulfill all your wishes.
            I also hope your mom gets well soon, sending strength to both of you 🙏
              <br /><br />
              I just wanted to take a moment to tell you how special you are.
        The way you carry so much love in your heart, even after everything you`ve been through,
        it`s honestly something rare and beautiful 💎🌸
              <br /><br />
              May this year bring you more peace, more happiness, and many moments where you feel truly light inside ✨
            </p>
            <div className="letter-divider" />
            <div className="letter-sig">Forever Friend 💕</div>
            <div className="letter-hearts">♥ ♥ ♥</div>
          </div>
        </div>
      )}
    </>
  );
}
