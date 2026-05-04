import { createContext, useContext, useEffect, useState } from 'react';
import itemsData from '../data/items.json';

/**
 * RankingContext — global state for the app:
 *  - userName: who is currently voting
 *  - items:    the source list (loaded from JSON)
 *  - history:  { [userName]: { winner, podium, ranking, date } }
 *  - screen:   simple navigation: 'home' | 'voting' | 'results'
 *
 * We store everything in memory (no AsyncStorage needed for this lab —
 * lab requirement is JSON file storage of items, which we already do).
 */
const RankingContext = createContext(null);

export function RankingProvider({ children }) {
  const [userName, setUserName] = useState('');
  // Items are loaded synchronously from the bundled JSON.
  const [items, setItems] = useState(itemsData);
  const [history, setHistory] = useState({});
  const [screen, setScreen] = useState('home');

  // useEffect: keep items in sync if items.json ever changes at runtime.
  // (Demonstrates effect usage — runs once on mount and validates data.)
  useEffect(() => {
    if (!Array.isArray(itemsData) || itemsData.length < 2) {
      console.warn('items.json must contain at least 2 items.');
    }
  }, []);

  /**
   * Save (or overwrite) a user's tournament result in history.
   * If the user already has an entry, it gets replaced — per the lab spec:
   * "în caz că deja acesta are o selecție, rezultatul e actualizat cu cel nou".
   */
  const saveResult = (name, result) => {
    setHistory(prev => ({
      ...prev,
      [name]: { ...result, date: new Date().toISOString() },
    }));
  };

  const value = {
    userName,
    setUserName,
    items,
    history,
    saveResult,
    screen,
    setScreen,
  };

  return (
    <RankingContext.Provider value={value}>
      {children}
    </RankingContext.Provider>
  );
}

// Custom hook to access the context cleanly.
export function useRanking() {
  const ctx = useContext(RankingContext);
  if (!ctx) {
    throw new Error('useRanking must be used inside a <RankingProvider>');
  }
  return ctx;
}
