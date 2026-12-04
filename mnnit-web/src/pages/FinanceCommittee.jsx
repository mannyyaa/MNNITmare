import React, { useState, useEffect, useCallback } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── Puzzle: crack a 4-digit code ────────────────────────────
   The code is derived from clues the user must decode.
   Each clue gives one digit via a mini math/logic problem.    */

const CODE = [7, 3, 9, 2]; // the secret code

const CLUES = [
  {
    digit: 0,
    question: 'Clue 1 — The first digit:',
    riddle: 'I am the number of days in a week, minus zero.',
    hint: '(days in a week)',
    answer: 7,
  },
  {
    digit: 1,
    question: 'Clue 2 — The second digit:',
    riddle: 'Take the number of sides on a triangle. Add the number of wheels on a bicycle. Subtract two.',
    hint: '(△ sides + 🚲 wheels − 2)',
    answer: 3,
  },
  {
    digit: 2,
    question: 'Clue 3 — The third digit:',
    riddle: 'I am the highest single digit. What am I?',
    hint: '(highest single digit)',
    answer: 9,
  },
  {
    digit: 3,
    question: 'Clue 4 — The fourth digit:',
    riddle: 'The number of eyes on a cyclops, plus one.',
    hint: '(cyclops eyes + 1)',
    answer: 2,
  },
];

const FinanceCommittee = () => {
  const [inputs, setInputs]     = useState(['', '', '', '']);
  const [errors, setErrors]     = useState([false, false, false, false]);
  const [solved, setSolved]     = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [shake, setShake]       = useState(false);

  const tryCode = () => {
    setAttempts(a => a + 1);
    const newErrors = inputs.map((v, i) => parseInt(v) !== CODE[i]);
    setErrors(newErrors);
    if (newErrors.every(e => !e)) {
      setSolved(true);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Finance Committee</h1>
            </div>

            {!solved ? (
              <div>
                <p style={{ fontSize: 13, color: '#555', marginBottom: 20 }}>
                  🔐 This page is protected by a 4-digit security code. Solve the clues to find each digit.
                </p>

                {CLUES.map((clue, i) => (
                  <div key={i} style={{
                    background: errors[i] ? '#fff0f0' : '#f8f8ff',
                    border: `1px solid ${errors[i] ? '#c00' : '#cce'}`,
                    borderRadius: 6, padding: '14px 18px', marginBottom: 12,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 'bold', color: '#003580', marginBottom: 6 }}>{clue.question}</div>
                    <div style={{ fontSize: 13, color: '#444', marginBottom: 8, fontStyle: 'italic' }}>{clue.riddle}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 11, color: '#aaa' }}>{clue.hint}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 12, color: '#888' }}>Digit {i + 1}:</span>
                      <input
                        type="number"
                        min={0} max={9}
                        value={inputs[i]}
                        onChange={e => {
                          const v = e.target.value.slice(-1);
                          const next = [...inputs]; next[i] = v; setInputs(next);
                          const nextErr = [...errors]; nextErr[i] = false; setErrors(nextErr);
                        }}
                        style={{
                          width: 48, height: 36, textAlign: 'center', fontSize: 20,
                          fontWeight: 'bold', border: `2px solid ${errors[i] ? '#c00' : '#35b0bd'}`,
                          borderRadius: 4, outline: 'none',
                        }}
                      />
                      {errors[i] && <span style={{ color: '#c00', fontSize: 11 }}>✗ wrong</span>}
                      {!errors[i] && inputs[i] !== '' && parseInt(inputs[i]) === clue.answer &&
                        <span style={{ color: '#27ae60', fontSize: 11 }}>✓</span>}
                    </div>
                  </div>
                ))}

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
                  <div style={{
                    display: 'flex', gap: 6,
                    animation: shake ? 'bog-shake 0.5s ease' : 'none',
                  }}>
                    {inputs.map((v, i) => (
                      <div key={i} style={{
                        width: 44, height: 52, border: '2px solid #35b0bd', borderRadius: 4,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 24, fontWeight: 'bold', color: '#003580', background: '#fff',
                      }}>{v}</div>
                    ))}
                  </div>
                  <button
                    onClick={tryCode}
                    style={{ padding: '10px 24px', background: '#003580', color: '#fff', border: 'none', borderRadius: 4, fontSize: 13, cursor: 'pointer' }}
                  >
                    Unlock
                  </button>
                  {attempts > 0 && errors.some(e => e) && (
                    <span style={{ fontSize: 11, color: '#c00', fontFamily: 'Comic Sans MS, cursive' }}>
                      Attempt {attempts} failed.
                    </span>
                  )}
                </div>
                <style>{`@keyframes bog-shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }`}</style>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: 80, marginBottom: 16 }}>💸</div>
                <h2 style={{ fontSize: 22, color: '#c00', fontFamily: 'Comic Sans MS, cursive', marginBottom: 12 }}>
                  Code Accepted!
                </h2>
                <p style={{ fontSize: 16, color: '#333', marginBottom: 8 }}>
                  Unlocked after <strong>{attempts}</strong> attempt{attempts !== 1 ? 's' : ''}.
                </p>
                <p style={{ fontSize: 20, fontWeight: 'bold', color: '#003580', marginBottom: 8 }}>
                  Regrettably…
                </p>
                <p style={{ fontSize: 18, color: '#555', fontFamily: 'Georgia, serif', lineHeight: 1.7 }}>
                  There is no Finance Committee.
                </p>
                <p style={{ fontSize: 13, color: '#aaa', marginTop: 12, fontStyle: 'italic' }}>
                  The finances are managed by vibes and collective anxiety.
                </p>
                <div style={{ fontSize: 48, marginTop: 24 }}>🪙🫧</div>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default FinanceCommittee;
