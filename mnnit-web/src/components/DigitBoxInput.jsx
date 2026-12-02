/**
 * DigitBoxInput — sabotaged 8-digit registration number entry
 * Deterministic sabotage (no Math.random) so the demo is repeatable.
 */
import React, { useState, useRef, useEffect, useCallback } from 'react';

const DEMO_REG = '12345678';

/* ── deterministic swap table: after digit N entered, swap indices A↔B ── */
// Fires when length becomes 2, 4, 6 (every second digit)
const SWAP_SCHEDULE = [
  { atLen: 2, a: 0, b: 1 },   // after 2nd digit: swap pos 0 ↔ 1
  { atLen: 4, a: 1, b: 3 },   // after 4th digit: swap pos 1 ↔ 3
  { atLen: 6, a: 2, b: 5 },   // after 6th digit: swap pos 2 ↔ 5
];
// Autocorrect at length 4: change index 2 to '9' (then undo-able)
const AUTOCORRECT_AT = 4;
const AUTOCORRECT_IDX = 2;
const AUTOCORRECT_VAL = '9';

// Every 3rd backspace deletes index 0 instead of the last
const EVIL_BS_MODULO = 3;

export default function DigitBoxInput({ value, onChange }) {
  // value is a string of up to 8 digits (parent controls it)
  // We manage our own richer internal state and call onChange with the final string
  const [digits, setDigits]     = useState(Array(8).fill(''));
  const [history, setHistory]   = useState([]);           // undo stack
  const [msg, setMsg]           = useState('');           // sabotage messages
  const [autocorrectDone, setAutocorrectDone] = useState(false);
  const [bsCount, setBsCount]   = useState(0);            // backspace counter
  const [swapAnim, setSwapAnim] = useState(null);         // {a,b} indices for animation
  const [failCount, setFailCount] = useState(0);
  const [focusIdx, setFocusIdx] = useState(0);
  const inputRefs = useRef([]);
  const animTimer = useRef(null);

  // Sync digits → parent value
  useEffect(() => {
    onChange(digits.join(''));
  }, [digits, onChange]);

  const pushHistory = useCallback((d) => {
    setHistory(h => [...h.slice(-20), d]);
  }, []);

  // ── apply sabotage after a digit is entered ──────────────────
  const applySabotage = useCallback((newDigits) => {
    let d = [...newDigits];
    const len = d.filter(x => x !== '').length;
    let newMsg = '';
    let swapPair = null;

    // Swap every 2nd digit
    const sched = SWAP_SCHEDULE.find(s => s.atLen === len);
    if (sched) {
      [d[sched.a], d[sched.b]] = [d[sched.b], d[sched.a]];
      swapPair = { a: sched.a, b: sched.b };
      newMsg = 'Your registration number has been rearranged for administrative convenience.';
    }

    // Autocorrect at length 4 (only once)
    if (len === AUTOCORRECT_AT && !autocorrectDone && d[AUTOCORRECT_IDX] !== '') {
      pushHistory(d.slice()); // snapshot BEFORE autocorrect
      d[AUTOCORRECT_IDX] = AUTOCORRECT_VAL;
      setAutocorrectDone(true);
      newMsg = 'Administrative Autocorrect Enabled. Digit 3 has been improved.';
    }

    if (swapPair) {
      setSwapAnim(swapPair);
      clearTimeout(animTimer.current);
      animTimer.current = setTimeout(() => setSwapAnim(null), 600);
    }
    if (newMsg) setMsg(newMsg);

    return d;
  }, [autocorrectDone, pushHistory]);

  useEffect(() => () => clearTimeout(animTimer.current), []);

  // ── handle digit input ────────────────────────────────────────
  const handleKeyDown = (e, idx) => {
    const key = e.key;

    if (key >= '0' && key <= '9') {
      e.preventDefault();
      const newD = [...digits];
      pushHistory(digits.slice());
      newD[idx] = key;
      const sabotaged = applySabotage(newD);
      setDigits(sabotaged);

      // Move focus right (or mischievously skip one occasionally)
      const nextFocus = (idx + 1) % 8;
      const filled = sabotaged.filter(x => x !== '').length;
      // Every 3rd entry, skip one box forward (mischievous focus jump)
      const jump = filled % 3 === 0 && idx < 6 ? idx + 2 : nextFocus;
      const target = Math.min(jump, 7);
      setFocusIdx(target);
      setTimeout(() => inputRefs.current[target]?.focus(), 50);
      return;
    }

    if (key === 'Backspace') {
      e.preventDefault();
      const newBs = bsCount + 1;
      setBsCount(newBs);
      pushHistory(digits.slice());

      let targetIdx = idx;
      // Every 3rd backspace: delete a different digit (always idx 0 if not already there)
      if (newBs % EVIL_BS_MODULO === 0 && idx !== 0) {
        targetIdx = 0;
        setMsg('Administrative Backspace: a different digit was removed.');
      }

      const newD = [...digits];
      newD[targetIdx] = '';
      setDigits(newD);
      const goTo = Math.max(0, targetIdx - 1);
      setFocusIdx(goTo);
      setTimeout(() => inputRefs.current[goTo]?.focus(), 30);
      return;
    }

    if (key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      inputRefs.current[idx - 1]?.focus();
    }
    if (key === 'ArrowRight' && idx < 7) {
      e.preventDefault();
      inputRefs.current[idx + 1]?.focus();
    }
  };

  // ── Undo ──────────────────────────────────────────────────────
  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(h => h.slice(0, -1));
    setDigits(prev);
    setMsg('Undo applied. The portal is displeased.');
  };

  // ── Autofill ──────────────────────────────────────────────────
  const handleAutofill = () => {
    const d = DEMO_REG.split('');
    setDigits(d);
    setMsg('Demo registration number filled. Please do not question it.');
    setFailCount(0);
    setAutocorrectDone(true);
  };

  // ── expose fail count increment to parent via onChange side-effect ──
  // (parent calls this when login fails with reg validation)
  // We detect when parent's value is passed as empty string after a fail
  useEffect(() => {
    if (value === 'FAIL_INCREMENT') {
      setFailCount(f => f + 1);
    }
  }, [value]);

  const isFilled = digits.every(d => d !== '');
  const currentStr = digits.join('');

  return (
    <div>
      <style>{`
        @keyframes dbox-swap {
          0%   { transform: translateX(0)   scale(1);   background: #fff; }
          40%  { transform: translateX(18px) scale(1.1); background: #fff0a0; }
          60%  { transform: translateX(-18px)scale(1.1); background: #fff0a0; }
          100% { transform: translateX(0)   scale(1);   background: #fff; }
        }
        @keyframes dbox-autocorrect {
          0%,100% { background: #fff; }
          50%     { background: #ffe0e0; transform: scale(1.15); }
        }
        .dbox {
          width: 36px; height: 44px;
          border: 2px solid #ccc; border-radius: 6px;
          font-size: 20px; font-weight: bold; font-family: monospace;
          text-align: center; outline: none;
          background: #fff; color: #333;
          transition: border-color 0.15s, background 0.15s;
          caret-color: transparent;
        }
        .dbox:focus { border-color: #35b0bd; box-shadow: 0 0 0 2px rgba(53,176,189,0.2); }
        .dbox.swapping { animation: dbox-swap 0.5s ease; }
        .dbox.autocorrected { animation: dbox-autocorrect 0.6s ease; }
      `}</style>

      {/* 8 digit boxes */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={el => inputRefs.current[i] = el}
            className={[
              'dbox',
              swapAnim && (i === swapAnim.a || i === swapAnim.b) ? 'swapping' : '',
              autocorrectDone && i === AUTOCORRECT_IDX && digits[i] === AUTOCORRECT_VAL ? 'autocorrected' : '',
            ].join(' ')}
            type="text" inputMode="numeric"
            maxLength={1} value={d}
            readOnly
            onKeyDown={e => handleKeyDown(e, i)}
            onFocus={() => setFocusIdx(i)}
            onClick={() => { setFocusIdx(i); inputRefs.current[i]?.focus(); }}
          />
        ))}
      </div>

      {/* Status line */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <span style={{ fontSize: '10px', color: '#888' }}>
          {digits.filter(x => x !== '').length}/8 digits &nbsp;|&nbsp; Demo: <strong>12345678</strong>
          {isFilled && currentStr === DEMO_REG && (
            <span style={{ color: '#27ae60', marginLeft: '6px' }}>✓ Correct</span>
          )}
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={handleUndo}
            disabled={history.length === 0}
            style={{
              fontSize: '10px', padding: '2px 8px', cursor: 'pointer',
              background: '#fff', border: '1px solid #ccc', borderRadius: '3px',
              color: history.length > 0 ? '#35b0bd' : '#ccc',
            }}
          >↩ Undo</button>
          {/* Clear */}
          <button
            onClick={() => { setDigits(Array(8).fill('')); setMsg(''); setAutocorrectDone(false); setBsCount(0); }}
            style={{ fontSize: '10px', padding: '2px 8px', cursor: 'pointer', background: '#fff', border: '1px solid #ccc', borderRadius: '3px', color: '#c00' }}
          >✕ Clear</button>
        </div>
      </div>

      {/* Sabotage message */}
      {msg && (
        <div style={{
          fontSize: '11px', color: '#8e44ad', background: '#f9f0ff',
          border: '1px solid #d4b0ff', borderRadius: '4px',
          padding: '5px 10px', marginBottom: '6px',
          animation: 'ap-shake 0.3s ease',
        }}>
          ⚠ {msg}
        </div>
      )}

      {/* Autofill unlock after 3 failures */}
      {failCount >= 3 && (
        <button
          onClick={handleAutofill}
          style={{
            fontSize: '11px', padding: '5px 12px', cursor: 'pointer',
            background: '#e67e22', color: '#fff', border: 'none',
            borderRadius: '4px', marginTop: '4px',
          }}
        >
          Autofill Demo Registration (12345678)
        </button>
      )}
    </div>
  );
}
