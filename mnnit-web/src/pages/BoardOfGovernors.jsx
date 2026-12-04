import React, { useState, useCallback } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── 15-puzzle (4×4 sliding tile) ──────────────────────────
   Tiles 1-15 + blank (0). Solved = [1,2,...,15,0]           */
function createSolved() {
  return [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
}

function shufflePuzzle() {
  const tiles = createSolved();
  // Do 500 random valid moves to guarantee solvability
  let blank = 15;
  for (let i = 0; i < 500; i++) {
    const row = Math.floor(blank / 4), col = blank % 4;
    const neighbors = [];
    if (row > 0) neighbors.push(blank - 4);
    if (row < 3) neighbors.push(blank + 4);
    if (col > 0) neighbors.push(blank - 1);
    if (col < 3) neighbors.push(blank + 1);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    [tiles[blank], tiles[pick]] = [tiles[pick], tiles[blank]];
    blank = pick;
  }
  return tiles;
}

function isSolved(tiles) {
  return createSolved().every((v, i) => v === tiles[i]);
}

const TILE_COLORS = [
  '','#c0392b','#e67e22','#f1c40f','#2ecc71',
  '#1abc9c','#3498db','#9b59b6','#e91e63','#ff5722',
  '#795548','#607d8b','#00bcd4','#8bc34a','#ff9800','#673ab7',
];

const BoardOfGovernors = () => {
  const [tiles, setTiles] = useState(() => shufflePuzzle());
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  const click = useCallback((i) => {
    if (solved) return;
    const blank = tiles.indexOf(0);
    const r1 = Math.floor(i / 4), c1 = i % 4;
    const r2 = Math.floor(blank / 4), c2 = blank % 4;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;
    const next = [...tiles];
    [next[i], next[blank]] = [next[blank], next[i]];
    setTiles(next);
    setMoves(m => m + 1);
    if (isSolved(next)) setSolved(true);
  }, [tiles, solved]);

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Board of Governors</h1>
            </div>

            {!solved ? (
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 13, color: '#555', marginBottom: 6 }}>
                  🔒 This page is locked. Solve the 15-puzzle to access the Board of Governors.
                </p>
                <p style={{ fontSize: 11, color: '#aaa', marginBottom: 18, fontFamily: 'Comic Sans MS, cursive' }}>
                  Arrange tiles 1–15 in order. Click a tile adjacent to the blank to move it.
                </p>

                {/* Grid */}
                <div style={{ display: 'inline-grid', gridTemplateColumns: 'repeat(4,72px)', gap: 4, marginBottom: 12 }}>
                  {tiles.map((val, i) => (
                    <div
                      key={i}
                      onClick={() => click(i)}
                      style={{
                        width: 72, height: 72,
                        background: val === 0 ? '#f0f0f0' : TILE_COLORS[val],
                        color: '#fff',
                        fontWeight: 'bold',
                        fontSize: 22,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: 6,
                        cursor: val === 0 ? 'default' : 'pointer',
                        boxShadow: val === 0 ? 'none' : '0 3px 8px rgba(0,0,0,0.25)',
                        border: val === 0 ? '2px dashed #ccc' : '2px solid rgba(255,255,255,0.3)',
                        transition: 'transform 0.08s',
                        userSelect: 'none',
                      }}
                    >
                      {val !== 0 && val}
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: 12, color: '#888', marginBottom: 10 }}>Moves: {moves}</div>
                <button
                  onClick={() => { setTiles(shufflePuzzle()); setMoves(0); setSolved(false); }}
                  style={{ fontSize: 11, padding: '4px 14px', cursor: 'pointer', background: '#35b0bd', color: '#fff', border: 'none', borderRadius: 4 }}
                >
                  Reshuffle
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: 80, marginBottom: 16 }}>🫙</div>
                <h2 style={{ fontSize: 24, color: '#c00', fontFamily: 'Comic Sans MS, cursive', marginBottom: 12 }}>
                  Congratulations!
                </h2>
                <p style={{ fontSize: 16, color: '#333', marginBottom: 8 }}>
                  You solved the puzzle in <strong>{moves}</strong> moves.
                </p>
                <p style={{ fontSize: 20, fontWeight: 'bold', color: '#003580', marginBottom: 8 }}>
                  Unfortunately…
                </p>
                <p style={{ fontSize: 18, color: '#555', fontFamily: 'Georgia, serif', lineHeight: 1.7 }}>
                  There is no Board of Governors.
                </p>
                <p style={{ fontSize: 13, color: '#aaa', marginTop: 12, fontStyle: 'italic' }}>
                  There never was. We just needed something to put here.
                </p>
                <div style={{ fontSize: 48, marginTop: 24 }}>🤷‍♂️</div>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default BoardOfGovernors;
