import React, { useState, useRef, useCallback, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── Image list ──────────────────────────────────────────── */
const IMAGES = [
  '/images/PhotoGallery/1.jpg',
  '/images/PhotoGallery/46516361_2264063690497706_1234710231817125888_n.jpg',
  '/images/PhotoGallery/DSC00972.JPG',
  '/images/PhotoGallery/DSC_0001 (1).JPG',
  '/images/PhotoGallery/DSC_0001.JPG',
  '/images/PhotoGallery/DSC_0002.jpg',
  '/images/PhotoGallery/DSC_0014.JPG',
  '/images/PhotoGallery/DSC_0127.JPG',
  '/images/PhotoGallery/DSC_0453.JPG',
  '/images/PhotoGallery/DSC_1193.JPG',
  '/images/PhotoGallery/DSC_6749.JPG',
];

/* ── Puzzle types ─────────────────────────────────────────── */
const PUZZLE_TYPES = ['grid', 'vertical', 'horizontal'];

/* ── Puzzle configs ── */
const GRID_COLS = 5, GRID_ROWS = 4;   // 20 pieces
const STRIP_COUNT = 7;                 // strips

/* ── Helpers ── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makePuzzle(type) {
  if (type === 'grid') {
    const n = GRID_COLS * GRID_ROWS;
    return shuffle(Array.from({ length: n }, (_, i) => i));
  }
  return shuffle(Array.from({ length: STRIP_COUNT }, (_, i) => i));
}

function isSolved(arr) {
  return arr.every((v, i) => v === i);
}

/* ── Styles ── */
const STYLE = `
  .pg-slot { border: 2px solid #35b0bd; border-radius: 4px; overflow: hidden; cursor: grab; position: relative; }
  .pg-slot:active { cursor: grabbing; }
  .pg-slot.drag-over { outline: 3px solid #27ae60; }
  .pg-piece { background-size: cover; background-repeat: no-repeat; }
  .pg-arrow-btn {
    display: flex; align-items: center; justify-content: center;
    width: 36px; height: 36px; border-radius: 50%;
    border: 2px solid #35b0bd; background: #fff;
    font-size: 18px; cursor: pointer; color: #003580;
    transition: background 0.15s;
    user-select: none;
  }
  .pg-arrow-btn:hover { background: #35b0bd; color: #fff; }
  @keyframes pg-solved-pop { 0%{transform:scale(0.8);opacity:0} 60%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
  .pg-solved-reveal { animation: pg-solved-pop 0.5s ease forwards; }
`;
if (!document.getElementById('pg-style')) {
  const tag = document.createElement('style');
  tag.id = 'pg-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

/* ── Arrow nav panel ──────────────────────────────────────────
   10 arrows rendered, only 1 random one actually works.        */
function ArrowPanel({ direction, onNavigate }) {
  const [activeIdx] = useState(() => Math.floor(Math.random() * 10));
  const symbol = direction === 'prev' ? '‹' : '›';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
      {Array.from({ length: 10 }, (_, i) => (
        <button
          key={i}
          className="pg-arrow-btn"
          onClick={i === activeIdx ? onNavigate : undefined}
          title=""
        >
          {symbol}
        </button>
      ))}
    </div>
  );
}

/* ── Grid puzzle ─────────────────────────────────────────── */
function GridPuzzle({ src, onSolved }) {
  const [pieces, setPieces] = useState(() => makePuzzle('grid'));
  const [solved, setSolved] = useState(false);
  const dragIdx = useRef(null);
  const W = 480, H = 360;
  const pw = W / GRID_COLS, ph = H / GRID_ROWS;
  const n = GRID_COLS * GRID_ROWS;

  const drop = useCallback((targetPos) => {
    if (dragIdx.current === null || dragIdx.current === targetPos) return;
    const src2 = dragIdx.current;
    dragIdx.current = null;
    setPieces(prev => {
      const next = [...prev];
      [next[src2], next[targetPos]] = [next[targetPos], next[src2]];
      if (isSolved(next)) { setSolved(true); setTimeout(onSolved, 800); }
      return next;
    });
  }, [onSolved]);

  return (
    <div>
      <div style={{ fontSize: 11, color: '#888', marginBottom: 8, textAlign: 'center', fontFamily: 'Comic Sans MS, cursive' }}>
        🧩 Grid puzzle — drag pieces into correct position ({GRID_COLS}×{GRID_ROWS})
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${GRID_COLS}, ${pw}px)`,
        gap: 2,
        width: W + (GRID_COLS - 1) * 2,
      }}>
        {pieces.map((pieceId, pos) => {
          const correctCol = pieceId % GRID_COLS;
          const correctRow = Math.floor(pieceId / GRID_COLS);
          return (
            <div
              key={pos}
              className="pg-slot pg-piece"
              style={{
                width: pw, height: ph,
                backgroundImage: `url("${src}")`,
                backgroundSize: `${W}px ${H}px`,
                backgroundPosition: `-${correctCol * pw}px -${correctRow * ph}px`,
                border: pieces[pos] === pos ? '2px solid #27ae60' : '2px solid rgba(53,176,189,0.4)',
                transform: `rotate(${(Math.random() * 6 - 3).toFixed(1)}deg)`,
              }}
              draggable
              onDragStart={() => { dragIdx.current = pos; }}
              onDragOver={e => e.preventDefault()}
              onDrop={() => drop(pos)}
            />
          );
        })}
      </div>
      <div style={{ textAlign: 'center', marginTop: 6, fontSize: 11, color: '#aaa' }}>
        {pieces.filter((v, i) => v === i).length}/{n} pieces in place
      </div>
    </div>
  );
}

/* ── Vertical strip puzzle ───────────────────────────────── */
function StripPuzzle({ src, orientation, onSolved }) {
  const [strips, setStrips] = useState(() => makePuzzle(orientation));
  const [solved, setSolved]  = useState(false);
  const dragIdx = useRef(null);
  const W = 480, H = 340;
  const n = STRIP_COUNT;
  const isVert = orientation === 'vertical';
  const sw = isVert ? W / n : W;
  const sh = isVert ? H : H / n;

  const drop = useCallback((targetPos) => {
    if (dragIdx.current === null || dragIdx.current === targetPos) return;
    const s = dragIdx.current;
    dragIdx.current = null;
    setStrips(prev => {
      const next = [...prev];
      [next[s], next[targetPos]] = [next[targetPos], next[s]];
      if (isSolved(next)) { setSolved(true); setTimeout(onSolved, 800); }
      return next;
    });
  }, [onSolved]);

  return (
    <div>
      <div style={{ fontSize: 11, color: '#888', marginBottom: 8, textAlign: 'center', fontFamily: 'Comic Sans MS, cursive' }}>
        🧩 {isVert ? 'Vertical' : 'Horizontal'} strip puzzle — drag strips to reorder
      </div>
      <div style={{
        display: 'flex',
        flexDirection: isVert ? 'row' : 'column',
        gap: 3,
        width: W,
      }}>
        {strips.map((stripId, pos) => (
          <div
            key={pos}
            className="pg-slot pg-piece"
            style={{
              width: sw, height: sh,
              backgroundImage: `url("${src}")`,
              backgroundSize: `${W}px ${H}px`,
              backgroundPosition: isVert
                ? `-${stripId * sw}px 0px`
                : `0px -${stripId * sh}px`,
              border: strips[pos] === pos ? '2px solid #27ae60' : '2px solid rgba(53,176,189,0.4)',
              flexShrink: 0,
            }}
            draggable
            onDragStart={() => { dragIdx.current = pos; }}
            onDragOver={e => e.preventDefault()}
            onDrop={() => drop(pos)}
          />
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 6, fontSize: 11, color: '#aaa' }}>
        {strips.filter((v, i) => v === i).length}/{n} strips in place
      </div>
    </div>
  );
}

/* ── Main page ───────────────────────────────────────────── */
export default function PhotoGallery() {
  const [imgIdx, setImgIdx]           = useState(0);
  const [puzzleType, setPuzzleType]   = useState(() => PUZZLE_TYPES[Math.floor(Math.random() * 3)]);
  const [puzzleKey, setPuzzleKey]     = useState(0);
  const [solvedImg, setSolvedImg]     = useState(null);
  const [navKeyPrev, setNavKeyPrev]   = useState(0); // remount arrow panels on nav
  const [navKeyNext, setNavKeyNext]   = useState(0);

  const navigate = useCallback((delta) => {
    const next = (imgIdx + delta + IMAGES.length) % IMAGES.length;
    setImgIdx(next);
    setSolvedImg(null);
    setPuzzleType(PUZZLE_TYPES[Math.floor(Math.random() * 3)]);
    setPuzzleKey(k => k + 1);
    // Remount arrow panels so a new random arrow is chosen
    setNavKeyPrev(k => k + 1);
    setNavKeyNext(k => k + 1);
  }, [imgIdx]);

  const onSolved = useCallback(() => {
    setSolvedImg(IMAGES[imgIdx]);
  }, [imgIdx]);

  const src = IMAGES[imgIdx];

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '12px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Photo Gallery</h1>
            </div>

            <div style={{ fontSize: 11, color: '#888', marginBottom: 14, fontFamily: 'Comic Sans MS, cursive' }}>
              Solve the puzzle to reveal the photo. Only one arrow on each side actually navigates — figure out which one.
              Pieces/strips with a <span style={{ color: '#27ae60', fontWeight: 'bold' }}>green border</span> are in the correct position.
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>

              {/* Prev arrows — 10, one works */}
              <ArrowPanel key={`prev-${navKeyPrev}`} direction="prev" onNavigate={() => navigate(-1)} />

              {/* Puzzle / solved area */}
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: 12, color: '#555', marginBottom: 8 }}>
                  Photo {imgIdx + 1} of {IMAGES.length}
                </div>

                {solvedImg ? (
                  <div className="pg-solved-reveal" style={{ textAlign: 'center' }}>
                    <img
                      src={solvedImg}
                      alt={`Gallery ${imgIdx + 1}`}
                      style={{ maxWidth: 480, maxHeight: 360, objectFit: 'contain', borderRadius: 4, boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}
                    />
                    <div style={{ marginTop: 8, fontSize: 11, color: '#27ae60', fontFamily: 'Comic Sans MS, cursive' }}>
                      🎉 Puzzle solved! Navigate to the next photo.
                    </div>
                  </div>
                ) : (
                  <div key={puzzleKey}>
                    {puzzleType === 'grid' && (
                      <GridPuzzle src={src} onSolved={onSolved} />
                    )}
                    {puzzleType === 'vertical' && (
                      <StripPuzzle src={src} orientation="vertical" onSolved={onSolved} />
                    )}
                    {puzzleType === 'horizontal' && (
                      <StripPuzzle src={src} orientation="horizontal" onSolved={onSolved} />
                    )}
                  </div>
                )}
              </div>

              {/* Next arrows — 10, one works */}
              <ArrowPanel key={`next-${navKeyNext}`} direction="next" onNavigate={() => navigate(1)} />

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
