import React, { useState, useEffect, useCallback } from 'react';

// Place image files in public/images/slideshow/ and update the src paths below.
// Example: '/images/slideshow/1.jpg' for a file at public/images/slideshow/1.jpg
const slides = [
  { title: '56th Annual Athletic Meet 2026',       src: '/images/slideshow/1.jpg' },
  { title: 'Depressed Student in Confusion',       src: '/images/slideshow/4.jpeg' },
  { title: 'Preventive Vigilance Campaign 2026',   src: '/images/slideshow/2.jpg' },
  { title: 'Nerdy Culture',                        src: '/images/slideshow/6.jpeg' },/*  */
  { title: 'International Day of Yoga 2026',       src: '/images/slideshow/3.jpg' },
  { title: 'Diamond Jubilee Underpass',            src: '/images/slideshow/5.jpg' },
];

const HeroCarousel = ({ height = 320 }) => {
  const [current, setCurrent] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  const go = useCallback((idx) => {
    setCurrent((idx + slides.length) % slides.length);
  }, []);

  // Auto-advance every 5s
  useEffect(() => {
    const t = setInterval(() => go(current + 1), 5000);
    return () => clearInterval(t);
  }, [current, go]);

  const handleError = (idx) => setImgErrors(prev => ({ ...prev, [idx]: true }));

  const slide = slides[current];

  return (
    <div className="carousel-wrap" style={{ height, width: '100%' }}>
      {/* Slides */}
      {slides.map((s, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: idx === current ? 1 : 0,
            transition: 'opacity 0.5s ease',
            zIndex: idx === current ? 1 : 0,
          }}
        >
          {imgErrors[idx] ? (
            /* Fallback placeholder */
            <div style={{
              width: '100%', height: '100%',
              background: '#1a3a5c',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', color: '#fff', textAlign: 'center', padding: '20px',
            }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px', textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
                Motilal Nehru National Institute of Technology
              </div>
              <div style={{ fontSize: '15px', color: '#a8d5e2' }}>Allahabad – Prayagraj</div>
              <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.85 }}>{s.title}</div>
            </div>
          ) : (
            <img
              src={s.src}
              alt={s.title}
              onError={() => handleError(idx)}
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', background: '#0d1f2d' }}
            />
          )}
        </div>
      ))}

      {/* Prev / Next */}
      <button className="carousel-btn carousel-prev" onClick={() => go(current - 1)} aria-label="Previous">‹</button>
      <button className="carousel-btn carousel-next" onClick={() => go(current + 1)} aria-label="Next">›</button>

      {/* Caption */}
      <div className="carousel-caption" style={{ zIndex: 5 }}>
        {slide.title}
      </div>
    </div>
  );
};

export default HeroCarousel;
