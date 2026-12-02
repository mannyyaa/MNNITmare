import React, { createContext, useContext, useState, useCallback } from 'react';

/*
 * Lightweight global chaos tracker.
 * Any component can call bump() to register an interaction.
 * Level thresholds:  3 = mild, 6 = medium, 10 = max.
 */

const ChaosCtx = createContext(null);

export function ChaosProvider({ children }) {
  const [interactions, setInteractions] = useState(0);
  const [popupSeen, setPopupSeen] = useState(false);

  const bump = useCallback(() => setInteractions(n => n + 1), []);
  const level = interactions >= 10 ? 3 : interactions >= 6 ? 2 : interactions >= 3 ? 1 : 0;

  return (
    <ChaosCtx.Provider value={{ interactions, level, bump, popupSeen, setPopupSeen }}>
      {children}
    </ChaosCtx.Provider>
  );
}

export function useChaos() {
  const ctx = useContext(ChaosCtx);
  if (!ctx) throw new Error('useChaos must be inside ChaosProvider');
  return ctx;
}
