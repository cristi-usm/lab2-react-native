import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  FlatList,
  ScrollView,
} from "react-native";

import { styles } from "./styles/homeStyles";
import items from "../data/items.json";
import { foodImages } from "../data/foodImages";

type FoodItem = {
  id: string;
  name: string;
  description: string;
  image: string;
};

type HistoryItem = {
  id: string;
  round: number;
  selected: string;
  eliminated: string;
};

type UserResult = {
  username: string;
  winner: string;
  winnerDescription: string;
  history: HistoryItem[];
};

export default function HomeScreen() {
  const [username, setUsername] = useState("");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [roundItems, setRoundItems] = useState<FoodItem[]>([]);
  const [nextRoundItems, setNextRoundItems] = useState<FoodItem[]>([]);
  const [pairIndex, setPairIndex] = useState(0);
  const [roundNumber, setRoundNumber] = useState(1);

  const [winner, setWinner] = useState<FoodItem | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [usersHistory, setUsersHistory] = useState<UserResult[]>([]);

  const firstFood = roundItems[pairIndex];
  const secondFood = roundItems[pairIndex + 1];

  function startGame() {
    if (!username.trim()) return;

    setStarted(true);
    setFinished(false);
    setRoundItems(items);
    setNextRoundItems([]);
    setPairIndex(0);
    setRoundNumber(1);
    setWinner(null);
    setHistory([]);
  }

  function vote(selectedItem: FoodItem, eliminatedItem: FoodItem) {
    const newHistory: HistoryItem[] = [
      ...history,
      {
        id: `${roundNumber}-${selectedItem.id}-${eliminatedItem.id}`,
        round: roundNumber,
        selected: selectedItem.name,
        eliminated: eliminatedItem.name,
      },
    ];

    const updatedNextRound = [...nextRoundItems, selectedItem];

    setHistory(newHistory);

    const nextPairIndex = pairIndex + 2;

    if (nextPairIndex >= roundItems.length) {
      if (updatedNextRound.length === 1) {
        const finalWinner = updatedNextRound[0];

        setWinner(finalWinner);

        const result: UserResult = {
          username,
          winner: finalWinner.name,
          winnerDescription: finalWinner.description,
          history: newHistory,
        };

        setUsersHistory((prev) => {
          const filtered = prev.filter((user) => user.username !== username);
          return [...filtered, result];
        });

        setFinished(true);
        return;
      }

      setRoundItems(updatedNextRound);
      setNextRoundItems([]);
      setPairIndex(0);
      setRoundNumber(roundNumber + 1);
      return;
    }

    setNextRoundItems(updatedNextRound);
    setPairIndex(nextPairIndex);
  }

  function restart() {
    setStarted(false);
    setFinished(false);
    setUsername("");
    setRoundItems([]);
    setNextRoundItems([]);
    setPairIndex(0);
    setRoundNumber(1);
    setWinner(null);
    setHistory([]);
  }

  if (!started) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Food Tournament</Text>
        <Text style={styles.subtitle}>Alege mâncarea ta preferată</Text>

        <TextInput
          style={styles.input}
          placeholder="Introdu numele tău"
          value={username}
          onChangeText={setUsername}
        />

        <Pressable style={styles.button} onPress={startGame}>
          <Text style={styles.buttonText}>Start</Text>
        </Pressable>
      </View>
    );
  }

  if (finished && winner) {
    return (
      <ScrollView style={styles.resultContainer}>
        <Text style={styles.title}>Rezultat final</Text>

        <View style={styles.winnerCard}>
          <Text style={styles.winnerTitle}>Câștigător:</Text>
          <Image source={foodImages[winner.image]} style={styles.resultImage} />
          <Text style={styles.foodName}>{winner.name}</Text>
          <Text style={styles.description}>{winner.description}</Text>
        </View>

        <Text style={styles.sectionTitle}>Clasamentul alegerilor tale</Text>

        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <Text style={styles.historyText}>Runda {item.round}</Text>
              <Text>Ales: {item.selected}</Text>
              <Text>Eliminat: {item.eliminated}</Text>
            </View>
          )}
        />

        <Text style={styles.sectionTitle}>Panou statistici utilizatori</Text>

        <FlatList
          data={usersHistory}
          keyExtractor={(item) => item.username}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <Text style={styles.historyText}>{item.username}</Text>
              <Text>Câștigător: {item.winner}</Text>
            </View>
          )}
        />

        <Pressable style={styles.button} onPress={restart}>
          <Text style={styles.buttonText}>Începe din nou</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (!firstFood || !secondFood) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Se încarcă...</Text>
      </View>
    );
  }

  return (
    <View style={styles.voteContainer}>
      <Text style={styles.title}>Runda {roundNumber}</Text>
      <Text style={styles.subtitle}>Utilizator: {username}</Text>

      <Pressable style={styles.foodCard} onPress={() => vote(firstFood, secondFood)}>
        <Image source={foodImages[firstFood.image]} style={styles.foodImage} />
        <Text style={styles.foodName}>{firstFood.name}</Text>
      </Pressable>

      <Text style={styles.vsText}>VS</Text>

      <Pressable style={styles.foodCard} onPress={() => vote(secondFood, firstFood)}>
        <Image source={foodImages[secondFood.image]} style={styles.foodImage} />
        <Text style={styles.foodName}>{secondFood.name}</Text>
      </Pressable>
    </View>
  );
}