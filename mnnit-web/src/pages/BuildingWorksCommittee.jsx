import React, { useState, useEffect, useCallback, useRef } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── Puzzle: Simon-Says memory sequence ──────────────────────
   A sequence of coloured buttons lights up. User must repeat
   it. Gets harder each round. 6 rounds to win.               */

const COLORS = [
  { id: 0, label: 'RED',    bg: '#e74c3c', lit: '#ff8a80' },
  { id: 1, label: 'BLUE',   bg: '#2980b9', lit: '#82b1ff' },
  { id: 2, label: 'GREEN',  bg: '#27ae60', lit: '#b9f6ca' },
  { id: 3, label: 'YELLOW', bg: '#f39c12', lit: '#ffff8d' },
];

const ROUNDS_TO_WIN = 6;

function genSequence(len) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 4));
}

const BuildingWorksCommittee = () => {
  const [phase, setPhase]       = useState('idle');  // idle | showing | input | win | lose
  const [sequence, setSequence] = useState([]);
  const [round, setRound]       = useState(1);
  const [litIdx, setLitIdx]     = useState(-1);       // which color is lit during show
  const [inputIdx, setInputIdx] = useState(0);        // how far into input user is
  const [flash, setFlash]       = useState(null);     // flash correct/wrong on user input
  const timeouts                = useRef([]);

  const clearTOs = () => { timeouts.current.forEach(clearTimeout); timeouts.current = []; };

  const showSequence = useCallback((seq) => {
    setPhase('showing');
    setLitIdx(-1);
    let delay = 600;
    seq.forEach((colorId, i) => {
      const t1 = setTimeout(() => setLitIdx(colorId), delay);
      const t2 = setTimeout(() => setLitIdx(-1),       delay + 500);
      timeouts.current.push(t1, t2);
      delay += 900;
    });
    const t3 = setTimeout(() => { setPhase('input'); setInputIdx(0); }, delay + 200);
    timeouts.current.push(t3);
  }, []);

  const startGame = () => {
    clearTOs();
    const seq = genSequence(1);
    setSequence(seq);
    setRound(1);
    setInputIdx(0);
    setFlash(null);
    showSequence(seq);
  };

  const handlePress = (colorId) => {
    if (phase !== 'input') return;
    const expected = sequence[inputIdx];
    if (colorId === expected) {
      setFlash('correct');
      setTimeout(() => setFlash(null), 300);
      const nextIdx = inputIdx + 1;
      if (nextIdx === sequence.length) {
        // completed this round
        if (round >= ROUNDS_TO_WIN) {
          setPhase('win');
        } else {
          const nextRound = round + 1;
          setRound(nextRound);
          const nextSeq = [...sequence, ...genSequence(1)];
          setSequence(nextSeq);
          setTimeout(() => showSequence(nextSeq), 800);
        }
      } else {
        setInputIdx(nextIdx);
      }
    } else {
      setFlash('wrong');
      setTimeout(() => { setFlash(null); setPhase('lose'); }, 500);
    }
  };

  useEffect(() => () => clearTOs(), []);

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Building Works Committee</h1>
            </div>

            {phase === 'win' ? (
              <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: 80, marginBottom: 16 }}>🏗️</div>
                <h2 style={{ fontSize: 22, color: '#c00', fontFamily: 'Comic Sans MS, cursive', marginBottom: 12 }}>
                  Impressive memory!
                </h2>
                <p style={{ fontSize: 20, fontWeight: 'bold', color: '#003580', marginBottom: 8 }}>
                  Sad news though…
                </p>
                <p style={{ fontSize: 18, color: '#555', fontFamily: 'Georgia, serif', lineHeight: 1.7 }}>
                  There is no Building Works Committee.
                </p>
                <p style={{ fontSize: 13, color: '#aaa', marginTop: 12, fontStyle: 'italic' }}>
                  Buildings here are constructed by sheer institutional will and ignored complaints.
                </p>
                <div style={{ fontSize: 48, marginTop: 24 }}>🧱🕳️</div>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 13, color: '#555', marginBottom: 6 }}>
                  🧠 This page is locked behind a memory sequence puzzle.
                </p>
                <p style={{ fontSize: 11, color: '#aaa', marginBottom: 20, fontFamily: 'Comic Sans MS, cursive' }}>
                  Watch the sequence, then repeat it. {ROUNDS_TO_WIN} rounds to unlock.
                </p>

                {/* Status */}
                <div style={{ marginBottom: 16, fontSize: 13, color: '#003580', fontWeight: 'bold' }}>
                  {phase === 'idle'    && 'Press START to begin'}
                  {phase === 'showing' && `Round ${round} — Watch carefully…`}
                  {phase === 'input'   && `Round ${round} — Your turn! (${inputIdx}/${sequence.length})`}
                  {phase === 'lose'    && '❌ Wrong! Try again.'}
                </div>

                {/* Colour buttons */}
                <div style={{ display: 'inline-grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
                  {COLORS.map(c => {
                    const isLit = litIdx === c.id;
                    const isFlashCorrect = flash === 'correct';
                    const isFlashWrong   = flash === 'wrong';
                    return (
                      <div
                        key={c.id}
                        onClick={() => handlePress(c.id)}
                        style={{
                          width: 120, height: 120,
                          background: isLit ? c.lit : c.bg,
                          borderRadius: 12,
                          cursor: phase === 'input' ? 'pointer' : 'default',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 'bold', fontSize: 15, color: '#fff',
                          boxShadow: isLit ? `0 0 30px 10px ${c.lit}` : '0 3px 10px rgba(0,0,0,0.3)',
                          transition: 'background 0.1s, box-shadow 0.1s',
                          userSelect: 'none',
                          border: isLit ? `3px solid #fff` : '3px solid rgba(255,255,255,0.2)',
                          filter: phase === 'showing' && !isLit ? 'brightness(0.5)' : 'brightness(1)',
                        }}
                      >
                        {c.label}
                      </div>
                    );
                  })}
                </div>

                {/* Progress */}
                {phase !== 'idle' && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
                    {Array.from({ length: ROUNDS_TO_WIN }, (_, i) => (
                      <div key={i} style={{
                        width: 20, height: 20, borderRadius: '50%',
                        background: i < round - 1 ? '#27ae60' : i === round - 1 && phase === 'input' ? '#f39c12' : '#ddd',
                        border: '2px solid #ccc',
                      }} />
                    ))}
                  </div>
                )}

                <button
                  onClick={startGame}
                  style={{ padding: '10px 28px', background: '#003580', color: '#fff', border: 'none', borderRadius: 4, fontSize: 13, cursor: 'pointer' }}
                >
                  {phase === 'idle' ? 'START' : 'RESTART'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default BuildingWorksCommittee;
