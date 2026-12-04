import React, { useState, useRef, useCallback, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── Data ─────────────────────────────────────────────────── */
const DEANS = [
  { sno: '1.', designation: 'Academic Affairs',                      name: 'Prof. Neeraj Tyagi' },
  { sno: '2.', designation: 'Faculty Welfare',                       name: 'Prof. Vinay Kumar Srivastava' },
  { sno: '3.', designation: 'Planning and Development',              name: 'Prof. Naresh Kumar' },
  { sno: '4.', designation: 'Research and Consultancy',              name: 'Prof. Shivesh Sharma' },
  { sno: '5.', designation: 'Students Welfare',                      name: 'Prof. Asheesh Kumar Singh' },
  { sno: '6.', designation: 'Resource Generation and International Affairs', name: 'Prof. Manoj Madhava Gore' },
];

/* ── Jigsaw puzzle ────────────────────────────────────────────
   We render the data table as a canvas image, slice it into
   a 4×4 grid of 16 pieces (last 2 are blank filler), shuffle,
   and let the user drag-and-drop pieces into place.
   A simpler but equally annoying approach: number tiles on a
   grid that must be arranged in row-major order.
   We go with a drag-drop tile approach on a visible grid.
─────────────────────────────────────────────────────────── */

const COLS = 3;
const ROWS = 7;
const TOTAL = COLS * ROWS; // 21 tiles
const TILE_W = 200;
const TILE_H = 60;

/* Build the "correct" tile labels from the table content */
function buildTileLabels() {
  const labels = [];
  // Header row: 3 tiles
  labels.push('S.No.', 'Designation', 'Name');
  // 6 data rows × 3 cells = 18
  for (const d of DEANS) {
    labels.push(d.sno, d.designation, d.name);
  }
  return labels; // exactly 21
}

const SOLVED_LABELS = buildTileLabels();

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Tile colours by column */
const COL_COLORS = ['#e3f2fd','#fff8e1','#e8f5e9','#fce4ec'];

const STYLE = `
  .jigsaw-grid {
    display: grid;
    grid-template-columns: repeat(${COLS}, ${TILE_W}px);
    grid-template-rows: repeat(${ROWS}, ${TILE_H}px);
    gap: 3px;
    border: 2px solid #35b0bd;
    padding: 6px;
    background: #f0f8ff;
    border-radius: 4px;
    user-select: none;
  }
  .jig-tile {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    font-size: 11.5px;
    font-family: Arial, sans-serif;
    text-align: center;
    padding: 4px 6px;
    cursor: grab;
    border: 2px solid transparent;
    transition: box-shadow 0.15s, border-color 0.15s, transform 0.1s;
    box-sizing: border-box;
    line-height: 1.3;
    word-break: break-word;
    overflow: hidden;
  }
  .jig-tile:active { cursor: grabbing; transform: scale(1.06); }
  .jig-tile.drag-over { border-color: #35b0bd; box-shadow: 0 0 0 3px rgba(53,176,189,0.4); }
  .jig-tile.correct { border-color: #27ae60 !important; }
  .jig-tile.empty { background: #eee !important; cursor: default; }
  @keyframes jig-solved {
    0%,100% { transform: scale(1); }
    50%     { transform: scale(1.03); }
  }
  .jig-solved-flash { animation: jig-solved 0.6s ease 3; }
`;

if (!document.getElementById('jigsaw-style')) {
  const tag = document.createElement('style');
  tag.id = 'jigsaw-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

function isSolvedState(tiles) {
  return tiles.every((t, i) => t.correctIdx === i);
}

function buildTiles() {
  const labels = SOLVED_LABELS;
  const tiles  = labels.map((label, i) => ({
    id:         i,
    correctIdx: i,
    label,
    col:        i % COLS,
  }));
  const shuffled = shuffleArray(tiles);
  return shuffled;
}

export default function Deans() {
  const [tiles, setTiles]   = useState(buildTiles);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves]   = useState(0);
  const dragIdx             = useRef(null); // position index being dragged

  const handleDragStart = useCallback((posIdx) => {
    dragIdx.current = posIdx;
  }, []);

  const handleDrop = useCallback((targetIdx) => {
    if (dragIdx.current === null || dragIdx.current === targetIdx) return;
    const src = dragIdx.current;
    dragIdx.current = null;
    setTiles(prev => {
      const next = [...prev];
      [next[src], next[targetIdx]] = [next[targetIdx], next[src]];
      return next;
    });
    setMoves(m => m + 1);
  }, []);

  // Check solved separately after tiles update
  useEffect(() => {
    if (tiles.every((t, i) => t.correctIdx === i)) setSolved(true);
  }, [tiles]);

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Deans</h1>
            </div>

            {solved ? (
              <div style={{ textAlign: 'center', padding: '32px 16px' }}>
                <img
                  src="/images/DeanPuzzle.jpg"
                  alt="Deans"
                  style={{ maxWidth: '100%', maxHeight: 320, objectFit: 'contain', borderRadius: 6, marginBottom: 16, boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}
                />
                <h2 style={{ color: '#003580', fontFamily: 'Comic Sans MS, cursive', marginBottom: 8 }}>
                  Puzzle Solved in {moves} moves!
                </h2>
                <p style={{ fontSize: 13, color: '#555', marginBottom: 20 }}>Here are the actual Deans of MNNIT:</p>
                <table className="data-table" style={{ margin: '0 auto', textAlign: 'left' }}>
                  <thead>
                    <tr><th>S.No.</th><th>Designation</th><th>Name</th></tr>
                  </thead>
                  <tbody>
                    {DEANS.map((d, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                        <td style={{ fontWeight: 'bold', color: '#003580' }}>{d.sno}</td>
                        <td>{d.designation}</td>
                        <td>{d.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: 11, color: '#888', marginBottom: 6, fontFamily: 'Comic Sans MS, cursive' }}>
                  🧩 The Deans table has been scrambled into a jigsaw. Drag and drop tiles to restore the correct order.
                </p>
                <p style={{ fontSize: 11, color: '#aaa', marginBottom: 16 }}>
                  Moves: {moves} &nbsp;|&nbsp;
                  Correct: {tiles.filter((t, i) => t.correctIdx === i).length}/{TOTAL}
                </p>

                <div
                  className="jigsaw-grid"
                  onDragOver={e => e.preventDefault()}
                >
                  {tiles.map((tile, posIdx) => {
                    const isCorrect = tile.correctIdx === posIdx;
                    const isEmpty   = tile.label === '';
                    const isHeader  = tile.correctIdx < COLS;
                    return (
                      <div
                        key={tile.id}
                        className={`jig-tile${isCorrect ? ' correct' : ''}${isEmpty ? ' empty' : ''}`}
                        style={{
                          background: isEmpty ? '#eee'
                            : isHeader   ? '#003580'
                            : COL_COLORS[tile.col],
                          color: isHeader ? '#fff' : '#222',
                          fontWeight: isHeader ? 'bold' : 'normal',
                          boxShadow: isCorrect ? 'inset 0 0 0 2px #27ae60' : '0 1px 4px rgba(0,0,0,0.12)',
                        }}
                        draggable={!isEmpty}
                        onDragStart={() => handleDragStart(posIdx)}
                        onDrop={() => handleDrop(posIdx)}
                        onDragOver={e => e.preventDefault()}
                      >
                        {tile.label}
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => { setTiles(buildTiles()); setMoves(0); setSolved(false); }}
                    style={{ padding: '6px 16px', background: '#35b0bd', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}
                  >
                    Reshuffle
                  </button>
                  <span style={{ fontSize: 11, color: '#aaa', alignSelf: 'center' }}>
                    Green border = tile in correct position
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
}
