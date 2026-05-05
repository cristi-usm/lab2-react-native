import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [username, setUsername] = useState('');
  const [screen, setScreen] = useState('welcome');
  const [rankings, setRankings] = useState([]);
  const [allResults, setAllResults] = useState([]);

  useEffect(() => {
    loadResults();
  }, []);

  async function loadResults() {
    try {
      const stored = await AsyncStorage.getItem('allResults');
      if (stored) setAllResults(JSON.parse(stored));
    } catch (_) {}
  }

  async function saveResult(user, winner) {
    const updated = allResults.filter(r => r.username !== user);
    updated.push({ username: user, language: winner.name });
    setAllResults(updated);
    try {
      await AsyncStorage.setItem('allResults', JSON.stringify(updated));
    } catch (_) {}
  }

  return (
    <AppContext.Provider value={{ username, setUsername, screen, setScreen, rankings, setRankings, allResults, saveResult }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
