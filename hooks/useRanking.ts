
import { useEffect, useMemo, useState } from "react";
import type { Item, MatchHistory, RankedItem } from "../types";

export function useRanking(initialItems: Item[]) {

  const [round, setRound] = useState<Item[]>(initialItems);
  const [pairIndex, setPairIndex] = useState(0);
  const [nextRound, setNextRound] = useState<Item[]>([]);
  const [wins, setWins] = useState<Record<string, number>>({});
  const [history, setHistory] = useState<MatchHistory[]>([]);


  useEffect(() => {
    const init: Record<string, number> = {};
    initialItems.forEach((it) => (init[it.id] = 0));
    setWins(init);
    setRound(initialItems);
    setPairIndex(0);
    setNextRound([]);
    setHistory([]);
  }, [initialItems]);


  const left = round[pairIndex * 2];
  const right = round[pairIndex * 2 + 1];


  const totalPairs = useMemo(() => Math.ceil(round.length / 2), [round.length]);

  const choose = (choice: Item, opponent?: Item) => {

    setWins((prev) => ({ ...prev, [choice.id]: (prev[choice.id] ?? 0) + 1 }));


    if (opponent) {
      setHistory((h) => [...h, { leftId: left.id, rightId: right.id, choiceId: choice.id }]);
    }


    const newNext = [...nextRound, choice];
    const pairsInRound = Math.floor(round.length / 2);
    const nextPair = pairIndex + 1;

    if (nextPair < pairsInRound) {
      setNextRound(newNext);
      setPairIndex(nextPair);
      return;
    }


    let newRoundArr = newNext;
    if (round.length % 2 === 1) {

      newRoundArr = [...newRoundArr, round[round.length - 1]];
    }

    setNextRound([]);
    setPairIndex(0);
    setRound(newRoundArr);
  };


  const isFinished = round.length === 1 && nextRound.length === 0 && pairIndex === 0;

  const winner = isFinished ? round[0] : undefined;


  const ranking: RankedItem[] = useMemo(() => {
    if (!Object.keys(wins).length) return [];
    return Object.entries(wins)
      .map(([id, score]) => {
        const it = initialItems.find((x) => x.id === id)!;
        return { id, score, name: it.name, description: it.description, image: it.image };
      })
      .sort((a, b) => b.score - a.score);
  }, [wins, initialItems]);

  const reset = () => {
    setRound(initialItems);
    setPairIndex(0);
    setNextRound([]);
    setHistory([]);
    const init: Record<string, number> = {};
    initialItems.forEach((it) => (init[it.id] = 0));
    setWins(init);
  };

  return {
    left,
    right,
    pairIndex,
    totalPairs,
    isFinished,
    winner,
    ranking,
    history,

    choose,
    reset,
  };
}
