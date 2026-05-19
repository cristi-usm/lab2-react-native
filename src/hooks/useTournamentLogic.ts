import { useState, useEffect } from 'react';
import itemsData from '../data/items.json';

export type Item = {
  id: string;
  name: string;
  description: string;
  image: any; // Am schimbat din string in any pentru a accepta require()
};
// Adaugă acest mapaj static imediat sub tipul Item
const imageMap: Record<string, any> = {
  "1": require("../../assets/Porsche-911_Carrera_GTS-2025-thb.jpg"),
  "2": require("../../assets/Ferrari-F8_Tributo-2020-thb.jpg"),
  "3": require("../../assets/Lamborghini-Huracan_Evo_Spyder-2019-thb.jpg"),
  "4": require("../../assets/McLaren-GTS-2024-thb.jpg"),
  "5": require("../../assets/Bugatti-Chiron-2017-thb.jpg"),
  "6": require("../../assets/Aston_Martin-DB12-2024-thb.jpg"),
  "7": require("../../assets/Audi-R8_Spyder-2019-thb.jpg"),
  "8": require("../../assets/Nissan-GT-R-2024-thb.jpg"),
};
export type HistoryItem = {
  round: number;
  optionA: string;
  optionB: string;
  chosen: string;
};

export const useTournamentLogic = () => {
  const [currentRoundItems, setCurrentRoundItems] = useState<Item[]>([]);
  const [nextRoundItems, setNextRoundItems] = useState<Item[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [winner, setWinner] = useState<Item | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [roundNum, setRoundNum] = useState(1);

  useEffect(() => {
    initTournament();
  }, []);

  const initTournament = () => {
    const mappedItems = itemsData.map(item => ({
      ...item,
      image: imageMap[item.id] || item.image
    }));


    const shuffled = [...mappedItems].sort(() => Math.random() - 0.5);
    setCurrentRoundItems(shuffled);
    setNextRoundItems([]);
    setCurrentIndex(0);
    setIsFinished(false);
    setWinner(null);
    setHistory([]);
    setRoundNum(1);
  };

  const handleVote = (winnerItem: Item, loserItem: Item) => {
    setHistory(prev => [
      ...prev,
      {
        round: roundNum,
        optionA: winnerItem.name,
        optionB: loserItem.name,
        chosen: winnerItem.name
      }
    ]);

    const updatedNextRound = [...nextRoundItems, winnerItem];

    if (currentIndex + 2 >= currentRoundItems.length) {
      // S-a terminat runda
      if (updatedNextRound.length === 1) {
        // S-a terminat turneul
        setWinner(updatedNextRound[0]);
        setIsFinished(true);
      } else {
        // Trecem la runda următoare
        setCurrentRoundItems(updatedNextRound);
        setNextRoundItems([]);
        setCurrentIndex(0);
        setRoundNum(prev => prev + 1);
      }
    } else {
      // Trecem la următoarea pereche din runda curentă
      setNextRoundItems(updatedNextRound);
      setCurrentIndex(prev => prev + 2);
    }
  };

  const currentPair = currentRoundItems.length > 1
    ? [currentRoundItems[currentIndex], currentRoundItems[currentIndex + 1]]
    : [];

  return {
    currentPair,
    handleVote,
    isFinished,
    winner,
    history,
    initTournament
  };
};
