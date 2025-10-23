import React, { createContext, useState, useEffect } from 'react';
import objectsData from '../data/objects.json';

export const RankingContext = createContext();

export const RankingProvider = ({ children }) => {
  const [userName, setUserName] = useState('');
  const [roundObjects, setRoundObjects] = useState([]);
  const [currentPair, setCurrentPair] = useState([]);
  const [winners, setWinners] = useState([]);
  const [ranking, setRanking] = useState([]);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    startNewTournament();
  }, []);

  const resetTournament = () => {
    setRoundObjects([]);
    setCurrentPair([]);
    setWinners([]);
    setRanking([]);
  };

  const startNewTournament = () => {
    const shuffled = [...objectsData].sort(() => Math.random() - 0.5);
    setRoundObjects(shuffled);
    setCurrentPair([shuffled[0], shuffled[1]]);
    setWinners([]);
    setRanking([]);
  };

  const vote = (selected) => {
    const newWinners = [...winners, selected];
    const remaining = roundObjects.filter(obj => obj.id !== selected.id);

    if (remaining.length >= 2) {
      setCurrentPair([remaining[0], remaining[1]]);
      setRoundObjects(remaining.slice(2));
      setWinners(newWinners);
    } else if (remaining.length === 1) {
      newWinners.push(remaining[0]);
      startNextRound(newWinners);
    } else {
      startNextRound(newWinners);
    }
  };

  const startNextRound = (newWinners) => {
    if (newWinners.length === 1) {
      setRanking(newWinners);
      saveStats(userName, newWinners);
      setCurrentPair([]);
      return;
    }

    const shuffled = [...newWinners].sort(() => Math.random() - 0.5);

    if (shuffled.length === 2) {
      setRoundObjects([]);
      setCurrentPair([shuffled[0], shuffled[1]]);
      setWinners([]);
    } else {
      setRoundObjects(shuffled);
      setCurrentPair([shuffled[0], shuffled[1]]);
      setWinners([]);
    }
  };

  const saveStats = (name, finalRanking) => {
    const newStat = { name, finalRanking: [...finalRanking] };
    const filtered = stats.filter(s => s.name !== name);
    setStats([...filtered, newStat]);
  };

  return (
    <RankingContext.Provider
      value={{
        userName,
        setUserName,
        currentPair,
        ranking,
        vote,
        startNewTournament,
        resetTournament,
        stats,
      }}
    >
      {children}
    </RankingContext.Provider>
  );
};
