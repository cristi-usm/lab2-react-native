import React, { useState } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import dogs from "../data/dogs.json";
import { images } from "../data/images";

const VotingScreen = ({ onFinish }) => {
  const [currentDogs, setCurrentDogs] = useState(dogs);
  const [pairIndex, setPairIndex] = useState(0);
  const [nextRound, setNextRound] = useState([]);

  const pair = currentDogs.slice(pairIndex, pairIndex + 2);

  const handleVote = (dog) => {
    const updatedNextRound = [...nextRound, dog];

    if (pairIndex + 2 >= currentDogs.length) {
      if (updatedNextRound.length === 1 && currentDogs.length === 1) {
        onFinish(updatedNextRound[0]);
      } else if (currentDogs.length === 2) {
        onFinish(updatedNextRound[0]);
      } else {
        setCurrentDogs(updatedNextRound);
        setNextRound([]);
        setPairIndex(0);
      }
    } else {
      setNextRound(updatedNextRound);
      setPairIndex(pairIndex + 2);
    }
  };

  if (pair.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alege câinele preferat 🐶</Text>
      <View style={styles.row}>
        {pair.map((dog) => (
          <Pressable
            key={dog.id}
            style={styles.card}
            onPress={() => handleVote(dog)}
          >
            <Image
              source={images[dog.id]}
              style={styles.image}
              resizeMode="cover"
            />
            <Text style={styles.name}>{dog.name}</Text>
            <Text style={styles.desc}>{dog.description}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#000" },
  row: { flexDirection: "row", justifyContent: "space-around", width: "100%" },
  card: {
    width: 150,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  image: { width: 120, height: 120, borderRadius: 10 },
  name: { marginTop: 10, fontWeight: "bold", fontSize: 16, color: "#000" },
  desc: { fontSize: 12, textAlign: "center", marginTop: 5, color: "#555" },
});

export default VotingScreen;
