import React, { useState, useEffect } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { getNextRound } from "../hooks/RankingLogic";
import { imagesMap } from "../assets/images";

export default function VoteScreen({ data, onFinish }) {
  const [roundItems, setRoundItems] = useState(data);
  const [index, setIndex] = useState(0);
  const [winners, setWinners] = useState([]);
  const [roundHistory, setRoundHistory] = useState([]); // pentru arborele final

  useEffect(() => {
    if (index >= roundItems.length && winners.length > 0) {
      const { nextRound, isFinal, winner } = getNextRound(winners);

      // salveaza runda curenta pentru arbore
      const currentRound = [];
      for (let i = 0; i < roundItems.length; i += 2) {
        const choice1 = roundItems[i];
        const choice2 = roundItems[i + 1];
        const matchWinner = winners[Math.floor(i / 2)];
        currentRound.push({
          choices: [choice1, choice2].filter(Boolean), // sa nu fie cumva undefined
          winner: matchWinner
        });
      }

      setRoundHistory(prev => [...prev, currentRound]);

      if (isFinal) {
        // trimitem și arborele procesat
        onFinish(winner, [...roundHistory, currentRound]);
      } else {
        setRoundItems(nextRound);
        setWinners([]);
        setIndex(0);
      }
    }
  }, [index]);

  if (index >= roundItems.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Se calculează următoarea rundă...</Text>
      </View>
    );
  }

  const item1 = roundItems[index];
  const item2 = roundItems[index + 1];

  const handleVote = (choice) => {
    setWinners(prev => [...prev, choice]);
    setIndex(prev => prev + 2);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alege preferatul tău</Text>

      {item1 && item2 ? (
        <View style={styles.optionsContainer}>
          <Pressable style={styles.card} onPress={() => handleVote(item1)}>
            <Image source={imagesMap[item1.image]} style={styles.image} />
            <Text style={styles.name}>{item1.name}</Text>
          </Pressable>

          <Text style={styles.vs}>VS</Text>

          <Pressable style={styles.card} onPress={() => handleVote(item2)}>
            <Image source={imagesMap[item2.image]} style={styles.image} />
            <Text style={styles.name}>{item2.name}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.singleChoice}>
          <Pressable style={styles.card} onPress={() => handleVote(item1)}>
            <Image source={imagesMap[item1.image]} style={styles.image} />
            <Text style={styles.name}>{item1.name}</Text>
          </Pressable>
        </View>
      )}

      <Text style={styles.progress}>
        Pereche {Math.floor(index / 2) + 1} din {Math.ceil(roundItems.length / 2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 20 },
  title: { fontSize: 22, marginBottom: 20, fontWeight: "bold" },
  optionsContainer: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", width: "100%" },
  singleChoice: { alignItems: "center", marginBottom: 20 },
  card: { width: "40%", backgroundColor: "#e0f7fa", padding: 10, borderRadius: 10, alignItems: "center", elevation: 3 },
  image: { width: 120, height: 120, borderRadius: 10, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "600", textAlign: "center" },
  vs: { fontSize: 24, fontWeight: "bold", color: "#333" },
  progress: { marginTop: 30, fontSize: 16, color: "#555" },
  text: { fontSize: 18, color: "#777" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
