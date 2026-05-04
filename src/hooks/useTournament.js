import { useMemo, useState } from 'react';

/**
 * useTournament — custom hook that manages the elimination bracket.
 *
 * Given an even number of items (works perfectly for 8 → 4 → 2 → 1):
 *   - Pairs them up into matchups for the current round.
 *   - When the user picks a winner, advances the bracket.
 *   - Tracks every match played (for the live ranking display).
 *   - Tracks who got eliminated in which round (for the final ranking).
 *
 * The hook returns:
 *   currentMatch: { left, right, roundLabel, matchIndex, totalInRound }
 *   pickWinner(item)
 *   isFinished, champion
 *   matchHistory: array of { round, winner, loser }
 *   eliminationByRound: { [roundIndex]: [items eliminated this round] }
 *   restart()
 *   roundLabel(): string for the current round (e.g. "Sferturi", "Semifinală")
 */
export default function useTournament(initialItems) {
  // Snapshot the starting list so restart() can reset to it.
  const [seed, setSeed] = useState(() => [...initialItems]);

  // Items still alive in the tournament, ordered as a flat list of pairs.
  const [alive, setAlive] = useState(() => [...initialItems]);

  // Items already chosen as winners in the current round (waiting for round to end).
  const [pendingWinners, setPendingWinners] = useState([]);

  // Round counter (0 = first round).
  const [roundIndex, setRoundIndex] = useState(0);

  // Cursor into the `alive` array — current matchup is alive[cursor], alive[cursor+1].
  const [cursor, setCursor] = useState(0);

  // Full history of matches played: { round, winner, loser }.
  const [matchHistory, setMatchHistory] = useState([]);

  // Eliminated grouped by round: { 0: [...], 1: [...], 2: [...] }.
  const [eliminationByRound, setEliminationByRound] = useState({});

  const totalRounds = useMemo(
    () => Math.ceil(Math.log2(Math.max(seed.length, 2))),
    [seed]
  );

  const isFinished = alive.length === 1 && pendingWinners.length === 0;
  const champion = isFinished ? alive[0] : null;

  const currentMatch = (() => {
    if (isFinished) return null;
    if (cursor + 1 >= alive.length) return null;
    return {
      left: alive[cursor],
      right: alive[cursor + 1],
      roundIndex,
      matchIndex: Math.floor(cursor / 2),
      totalInRound: alive.length / 2,
    };
  })();

  const roundLabel = () => {
    const remaining = alive.length;
    if (remaining === 2) return 'Finală';
    if (remaining === 4) return 'Semifinale';
    if (remaining === 8) return 'Sferturi';
    if (remaining === 16) return 'Optimi';
    return `Runda ${roundIndex + 1}`;
  };

  function pickWinner(winnerItem) {
    if (!currentMatch) return;

    const { left, right } = currentMatch;
    const loser = winnerItem.id === left.id ? right : left;

    const newHistory = [
      ...matchHistory,
      { round: roundIndex, winner: winnerItem, loser },
    ];
    setMatchHistory(newHistory);

    setEliminationByRound(prev => ({
      ...prev,
      [roundIndex]: [...(prev[roundIndex] || []), loser],
    }));

    const newPending = [...pendingWinners, winnerItem];

    // More matches in this round?
    if (cursor + 2 < alive.length) {
      setPendingWinners(newPending);
      setCursor(cursor + 2);
      return;
    }

    // Round just ended — promote pending winners to the next round.
    if (newPending.length === 1) {
      // Only one survivor → tournament finished.
      setAlive(newPending);
      setPendingWinners([]);
      // Stop here; isFinished will become true.
      return;
    }

    setAlive(newPending);
    setPendingWinners([]);
    setCursor(0);
    setRoundIndex(roundIndex + 1);
  }

  function restart(newItems) {
    const fresh = newItems ? [...newItems] : [...seed];
    setSeed(fresh);
    setAlive(fresh);
    setPendingWinners([]);
    setRoundIndex(0);
    setCursor(0);
    setMatchHistory([]);
    setEliminationByRound({});
  }

  /**
   * Build a complete final ranking, ordered 1..N.
   * Strategy: champion is #1, runner-up is #2, then losers grouped by
   * the round they were eliminated in (later round = higher rank).
   */
  function buildFinalRanking() {
    if (!isFinished) return [];
    const ranking = [];
    ranking.push(champion);

    // Final's loser is the runner-up.
    const finalRound = totalRounds - 1;
    const finalists = eliminationByRound[finalRound] || [];
    if (finalists[0]) ranking.push(finalists[0]);

    // Then earlier rounds, latest first.
    for (let r = totalRounds - 2; r >= 0; r--) {
      const losers = eliminationByRound[r] || [];
      losers.forEach(l => ranking.push(l));
    }
    return ranking;
  }

  return {
    currentMatch,
    pickWinner,
    isFinished,
    champion,
    matchHistory,
    eliminationByRound,
    restart,
    roundLabel,
    buildFinalRanking,
    totalRounds,
  };
}
