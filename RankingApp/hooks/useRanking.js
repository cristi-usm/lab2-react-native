import { useState } from 'react';
import languages from '../data/languages.json';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useRanking() {
  const [contestants, setContestants] = useState([]);
  const [matchIndex, setMatchIndex] = useState(0);
  const [roundWinners, setRoundWinners] = useState([]);
  const [eliminated, setEliminated] = useState([]);
  const [winner, setWinner] = useState(null);
  const [matchesDone, setMatchesDone] = useState(0);

  function startTournament() {
    setContestants(shuffle(languages));
    setMatchIndex(0);
    setRoundWinners([]);
    setEliminated([]);
    setWinner(null);
    setMatchesDone(0);
  }

  function getCurrentMatch() {
    const i = matchIndex * 2;
    if (i + 1 >= contestants.length) return null;
    return [contestants[i], contestants[i + 1]];
  }

  function pickWinner(chosen) {
    const match = getCurrentMatch();
    const loser = match[0].id === chosen.id ? match[1] : match[0];
    const newRoundWinners = [...roundWinners, chosen];
    const newEliminated = [loser, ...eliminated];
    const newMatchesDone = matchesDone + 1;
    const nextIndex = matchIndex + 1;

    if ((nextIndex * 2) >= contestants.length) {
      if (newRoundWinners.length === 1) {
        setWinner(newRoundWinners[0]);
        setEliminated(newEliminated);
        setMatchesDone(newMatchesDone);
      } else {
        setContestants(newRoundWinners);
        setMatchIndex(0);
        setRoundWinners([]);
        setEliminated(newEliminated);
        setMatchesDone(newMatchesDone);
      }
    } else {
      setMatchIndex(nextIndex);
      setRoundWinners(newRoundWinners);
      setEliminated(newEliminated);
      setMatchesDone(newMatchesDone);
    }
  }

  function getRanking() {
    if (!winner) return [];
    return [winner, ...eliminated];
  }

  const totalMatches = languages.length - 1;

  return {
    startTournament,
    pickWinner,
    getCurrentMatch,
    winner,
    getRanking,
    totalMatches,
    matchesDone,
  };
}
