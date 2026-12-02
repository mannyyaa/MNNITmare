import React, { useState, useEffect, useCallback, useRef } from 'react';

const slides = [
  { title: '56th Annual Athletic Meet 2026',       src: '/images/slideshow/1.jpg' },
  { title: 'Depressed Student in Confusion',       src: '/images/slideshow/4.jpeg' },
  { title: 'Preventive Vigilance Campaign 2026',   src: '/images/slideshow/2.jpg' },
  { title: 'Nerdy Culture',                        src: '/images/slideshow/6.jpeg' },
  { title: 'International Day of Yoga 2026',       src: '/images/slideshow/3.jpg' },
  { title: 'Diamond Jubilee Underpass',            src: '/images/slideshow/5.jpg' },
];

/* ── All glitch keyframes ─────────────────────────────────── */
const GLITCH_STYLE = `
  /* Whole-slide skew/scale jitter */
  @keyframes glitch-skew {
    0%   { transform: skewX(0deg)  scaleY(1);    }
    7%   { transform: skewX(-8deg) scaleY(1.05); }
    14%  { transform: skewX(6deg)  scaleY(0.96); }
    21%  { transform: skewX(0deg)  scaleY(1);    }
    50%  { transform: skewX(4deg)  scaleY(1.03); }
    57%  { transform: skewX(-5deg) scaleY(0.97); }
    64%  { transform: skewX(0deg)  scaleY(1);    }
    85%  { transform: skewX(-3deg) scaleY(1.02); }
    100% { transform: skewX(0deg)  scaleY(1);    }
  }

  /* Horizontal tear — big chunks shift left/right */
  @keyframes glitch-tear {
    0%,100% { clip-path: inset(0 0 95% 0); transform: translateX(0);     }
    10%     { clip-path: inset(10% 0 60% 0); transform: translateX(-18px); }
    20%     { clip-path: inset(55% 0 30% 0); transform: translateX(14px);  }
    30%     { clip-path: inset(75% 0 10% 0); transform: translateX(-10px); }
    40%     { clip-path: inset(30% 0 55% 0); transform: translateX(20px);  }
    50%     { clip-path: inset(0  0 80% 0); transform: translateX(-8px);  }
    60%     { clip-path: inset(85% 0 5%  0); transform: translateX(16px);  }
    70%     { clip-path: inset(45% 0 40% 0); transform: translateX(-12px); }
    80%     { clip-path: inset(20% 0 65% 0); transform: translateX(9px);   }
    90%     { clip-path: inset(60% 0 25% 0); transform: translateX(-6px);  }
  }

  /* Red channel ghost */
  @keyframes glitch-r {
    0%,100% { clip-path: inset(40% 0 50% 0); transform: translate(-5px,  2px); }
    20%     { clip-path: inset(10% 0 70% 0); transform: translate( 6px, -2px); }
    40%     { clip-path: inset(62% 0 18% 0); transform: translate(-4px,  4px); }
    60%     { clip-path: inset(82% 0 4%  0); transform: translate( 7px, -3px); }
    80%     { clip-path: inset(25% 0 55% 0); transform: translate(-3px,  1px); }
  }

  /* Blue channel ghost */
  @keyframes glitch-b {
    0%,100% { clip-path: inset(55% 0 30% 0); transform: translate( 5px, -2px); }
    20%     { clip-path: inset(5%  0 82% 0); transform: translate(-6px,  3px); }
    40%     { clip-path: inset(72% 0 8%  0); transform: translate( 4px, -4px); }
    60%     { clip-path: inset(15% 0 68% 0); transform: translate(-7px,  2px); }
    80%     { clip-path: inset(48% 0 38% 0); transform: translate( 3px, -1px); }
  }

  /* Green channel ghost */
  @keyframes glitch-g {
    0%,100% { clip-path: inset(20% 0 65% 0); transform: translate( 2px,  5px); }
    25%     { clip-path: inset(70% 0 15% 0); transform: translate(-3px, -4px); }
    50%     { clip-path: inset(35% 0 48% 0); transform: translate( 6px,  2px); }
    75%     { clip-path: inset(5%  0 78% 0); transform: translate(-4px,  3px); }
  }

  /* Scanlines crawl */
  @keyframes scanlines {
    0%   { background-position: 0 0;     }
    100% { background-position: 0 100px; }
  }

  /* Noise grain flicker */
  @keyframes noise-flicker {
    0%,100% { opacity: 0.05; transform: translate(0,   0);   }
    20%     { opacity: 0.12; transform: translate(-2px, 1px); }
    40%     { opacity: 0.04; transform: translate( 1px,-2px); }
    60%     { opacity: 0.10; transform: translate( 2px, 2px); }
    80%     { opacity: 0.07; transform: translate(-1px, 1px); }
  }

  /* Full-frame invert flash */
  @keyframes glitch-invert {
    0%,89%,100% { filter: invert(0)  brightness(1);   }
    90%         { filter: invert(1)  brightness(1.4); }
    94%         { filter: invert(0)  brightness(1);   }
    96%         { filter: invert(1)  brightness(1.2); }
    98%         { filter: invert(0)  brightness(1);   }
  }

  /* Black & white drain — fades colour out then slams back */
  @keyframes glitch-bw {
    0%,100% { filter: grayscale(0)   contrast(1)   brightness(1);   }
    10%     { filter: grayscale(1)   contrast(1.3) brightness(0.85); }
    40%     { filter: grayscale(1)   contrast(1.5) brightness(0.7);  }
    55%     { filter: grayscale(0.6) contrast(1.2) brightness(0.9);  }
    70%     { filter: grayscale(1)   contrast(1.4) brightness(0.8);  }
    88%     { filter: grayscale(0.2) contrast(1.1) brightness(1.05); }
  }

  /* Hue rotation spin */
  @keyframes glitch-hue {
    0%   { filter: hue-rotate(0deg)   saturate(1)   brightness(1);    }
    15%  { filter: hue-rotate(90deg)  saturate(3)   brightness(1.1);  }
    30%  { filter: hue-rotate(180deg) saturate(1.5) brightness(0.9);  }
    50%  { filter: hue-rotate(270deg) saturate(4)   brightness(1.2);  }
    65%  { filter: hue-rotate(60deg)  saturate(2)   brightness(0.85); }
    80%  { filter: hue-rotate(330deg) saturate(3.5) brightness(1.1);  }
    100% { filter: hue-rotate(360deg) saturate(1)   brightness(1);    }
  }

  /* Vertical jump — image snaps up/down abruptly */
  @keyframes glitch-vjump {
    0%,100% { transform: translateY(0);    }
    8%      { transform: translateY(-12px); }
    9%      { transform: translateY(8px);  }
    10%     { transform: translateY(0);    }
    45%     { transform: translateY(6px);  }
    46%     { transform: translateY(-9px); }
    47%     { transform: translateY(0);    }
    78%     { transform: translateY(-5px); }
    79%     { transform: translateY(10px); }
    80%     { transform: translateY(0);    }
  }

  /* Pixel-block corruption — dark rectangles flash over image */
  @keyframes glitch-block1 {
    0%,100% { opacity: 0; top: 10%;  left: 5%;  width: 40%; height: 8%;  }
    50%     { opacity: 1; top: 60%;  left: 30%; width: 25%; height: 5%;  }
  }
  @keyframes glitch-block2 {
    0%,100% { opacity: 0; top: 70%;  left: 50%; width: 35%; height: 6%;  }
    50%     { opacity: 1; top: 20%;  left: 10%; width: 50%; height: 10%; }
  }
  @keyframes glitch-block3 {
    0%,100% { opacity: 0; top: 40%;  left: 20%; width: 20%; height: 4%;  }
    50%     { opacity: 1; top: 80%;  left: 60%; width: 30%; height: 7%;  }
  }

  /* Caption scramble */
  @keyframes caption-glitch {
    0%,100% { transform: translate(0,0)      skewX(0deg);   color: #0ff; letter-spacing: 0.15em; }
    15%     { transform: translate(-3px,1px) skewX(-4deg);  color: #f0f; letter-spacing: 0.3em;  }
    30%     { transform: translate(4px,-2px) skewX(3deg);   color: #ff0; letter-spacing: 0.05em; }
    50%     { transform: translate(-2px,3px) skewX(0deg);   color: #0ff; letter-spacing: 0.2em;  }
    70%     { transform: translate(3px,-1px) skewX(-2deg);  color: #f00; letter-spacing: 0.1em;  }
    85%     { transform: translate(-1px,2px) skewX(5deg);   color: #0f0; letter-spacing: 0.25em; }
  }

  .glitch-skew-anim  { animation: glitch-skew  0.55s infinite linear;       }
  .glitch-vjump-anim { animation: glitch-vjump 1.2s  infinite linear;       }
  .glitch-invert-anim{ animation: glitch-invert 2.5s infinite linear;       }
  .glitch-hue-anim   { animation: glitch-hue   1.8s  infinite linear;       }
`;

/* ── Effect pool — each entry describes one randomisable effect ── */
const EFFECTS = ['skew', 'vjump', 'invert', 'hue', 'tear', 'rgb', 'scanlines', 'blocks', 'noise', 'bw'];

/* Pick a random subset of n effects from the pool */
function pickEffects(n) {
  const shuffled = [...EFFECTS].sort(() => Math.random() - 0.5);
  return new Set(shuffled.slice(0, n));
}

const HeroCarousel = ({ height = 320 }) => {
  const [current, setCurrent]       = useState(0);
  const [imgErrors, setImgErrors]   = useState({});
  const [hovered, setHovered]       = useState(false);
  const [activeEffects, setActive]  = useState(new Set());
  const styleInjected               = useRef(false);
  const rotateRef                   = useRef(null);

  /* Inject keyframes once */
  useEffect(() => {
    if (styleInjected.current) return;
    styleInjected.current = true;
    const tag = document.createElement('style');
    tag.textContent = GLITCH_STYLE;
    document.head.appendChild(tag);
  }, []);

  /* Auto-advance slides */
  const go = useCallback((idx) => setCurrent((idx + slides.length) % slides.length), []);
  useEffect(() => {
    const t = setInterval(() => go(current + 1), 5000);
    return () => clearInterval(t);
  }, [current, go]);

  /* While hovered: rotate through random effect combos every 350–700 ms */
  useEffect(() => {
    if (!hovered) {
      clearInterval(rotateRef.current);
      setActive(new Set());
      return;
    }
    const rotate = () => {
      const count = 2 + Math.floor(Math.random() * 4); // 2–5 effects at once
      setActive(pickEffects(count));
    };
    rotate(); // fire immediately on hover
    rotateRef.current = setInterval(rotate, 350 + Math.random() * 350);
    return () => clearInterval(rotateRef.current);
  }, [hovered]);

  const handleError = (idx) => setImgErrors(prev => ({ ...prev, [idx]: true }));
  const slide = slides[current];
  const fx = activeEffects;

  /* Compose base image filter from active effects */
  const baseFilter = [
    'contrast(1.3)',
    'brightness(0.88)',
    fx.has('invert')  ? '' : 'saturate(2)',
  ].filter(Boolean).join(' ');

  /* Wrapper class: stacking transforms — only one anim on the wrapper */
  const wrapperClass = [
    fx.has('skew')   ? 'glitch-skew-anim'   : '',
    fx.has('vjump')  ? 'glitch-vjump-anim'  : '',
  ].filter(Boolean)[0] || ''; // only first to avoid conflict

  const wrapperInlineAnim = fx.has('invert') ? { animation: 'glitch-invert 2.5s infinite linear' }
                          : fx.has('hue')    ? { animation: 'glitch-hue 1.8s infinite linear' }
                          : fx.has('bw')     ? { animation: 'glitch-bw 1.4s infinite linear' }
                          : {};

  return (
    <div
      className="carousel-wrap"
      style={{ height, width: '100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={idx === current && hovered ? wrapperClass : ''}
          style={{
            position: 'absolute', inset: 0,
            opacity: idx === current ? 1 : 0,
            transition: hovered ? 'none' : 'opacity 0.5s ease',
            zIndex: idx === current ? 1 : 0,
            ...(idx === current && hovered ? wrapperInlineAnim : {}),
          }}
        >
          {imgErrors[idx] ? (
            <div style={{
              width: '100%', height: '100%', background: '#1a3a5c',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', color: '#fff', textAlign: 'center', padding: '20px',
            }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
                Motilal Nehru National Institute of Technology
              </div>
              <div style={{ fontSize: '15px', color: '#a8d5e2' }}>Allahabad – Prayagraj</div>
              <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.85 }}>{s.title}</div>
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>

              {/* ── Base image ── */}
              <img
                src={s.src} alt={s.title}
                onError={() => handleError(idx)}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'contain', display: 'block',
                  background: '#0d1f2d',
                  filter: hovered && idx === current ? baseFilter : 'none',
                  transition: 'filter 0.08s',
                }}
              />

              {/* ── Horizontal tear layer ── */}
              {hovered && idx === current && fx.has('tear') && (
                <img src={s.src} alt="" aria-hidden="true" style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%', objectFit: 'contain',
                  mixBlendMode: 'hard-light',
                  filter: 'contrast(1.5) brightness(0.9)',
                  opacity: 0.85,
                  animation: 'glitch-tear 0.3s infinite steps(1)',
                  pointerEvents: 'none',
                }} />
              )}

              {/* ── RGB channel splits ── */}
              {hovered && idx === current && fx.has('rgb') && (<>
                <img src={s.src} alt="" aria-hidden="true" style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%', objectFit: 'contain',
                  mixBlendMode: 'screen',
                  filter: 'contrast(2.5) saturate(12) hue-rotate(0deg) brightness(0.65)',
                  opacity: 0.65,
                  animation: 'glitch-r 0.35s infinite steps(1)',
                  pointerEvents: 'none',
                }} />
                <img src={s.src} alt="" aria-hidden="true" style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%', objectFit: 'contain',
                  mixBlendMode: 'screen',
                  filter: 'contrast(2.5) saturate(12) hue-rotate(220deg) brightness(0.6)',
                  opacity: 0.55,
                  animation: 'glitch-b 0.35s infinite steps(1)',
                  pointerEvents: 'none',
                }} />
                <img src={s.src} alt="" aria-hidden="true" style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%', objectFit: 'contain',
                  mixBlendMode: 'screen',
                  filter: 'contrast(2) saturate(10) hue-rotate(120deg) brightness(0.55)',
                  opacity: 0.45,
                  animation: 'glitch-g 0.4s infinite steps(1)',
                  pointerEvents: 'none',
                }} />
              </>)}

              {/* ── Scanlines ── */}
              {hovered && idx === current && fx.has('scanlines') && (
                <div aria-hidden="true" style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 3px)',
                  animation: 'scanlines 0.25s linear infinite',
                }} />
              )}

              {/* ── Pixel-block corruption ── */}
              {hovered && idx === current && fx.has('blocks') && (<>
                <div aria-hidden="true" style={{
                  position: 'absolute', pointerEvents: 'none',
                  background: 'rgba(0,255,255,0.35)',
                  animation: 'glitch-block1 0.22s infinite steps(1)',
                  mixBlendMode: 'difference',
                }} />
                <div aria-hidden="true" style={{
                  position: 'absolute', pointerEvents: 'none',
                  background: 'rgba(255,0,255,0.3)',
                  animation: 'glitch-block2 0.18s infinite steps(1)',
                  mixBlendMode: 'difference',
                }} />
                <div aria-hidden="true" style={{
                  position: 'absolute', pointerEvents: 'none',
                  background: 'rgba(255,255,0,0.25)',
                  animation: 'glitch-block3 0.28s infinite steps(1)',
                  mixBlendMode: 'difference',
                }} />
              </>)}

              {/* ── Noise grain ── */}
              {hovered && idx === current && fx.has('noise') && (
                <div aria-hidden="true" style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  backgroundSize: 'cover',
                  mixBlendMode: 'overlay',
                  animation: 'noise-flicker 0.12s infinite steps(1)',
                }} />
              )}

            </div>
          )}
        </div>
      ))}

      {/* Prev / Next */}
      <button className="carousel-btn carousel-prev" style={{ zIndex: 10 }} onClick={() => go(current - 1)} aria-label="Previous">‹</button>
      <button className="carousel-btn carousel-next" style={{ zIndex: 10 }} onClick={() => go(current + 1)} aria-label="Next">›</button>

      {/* Caption — also glitches */}
      <div
        className="carousel-caption"
        style={{
          zIndex: 10,
          animation: hovered ? 'caption-glitch 0.5s infinite steps(1)' : 'none',
          filter: hovered ? 'blur(0.6px)' : 'none',
          color: hovered ? '#0ff' : '#fff',
          transition: 'color 0.1s, filter 0.1s',
        }}
      >
        {slide.title}
      </div>
    </div>
  );
};

export default HeroCarousel;
