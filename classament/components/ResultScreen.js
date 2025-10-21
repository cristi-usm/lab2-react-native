import React from "react";
import { View, StyleSheet, Text, Pressable, ScrollView, Image } from "react-native";
import { imagesMap } from "../assets/images";
import DecisionTree from "./DecisionTree";

export default function ResultScreen({ winner, rounds, onRestart, onViewStats }) {
  if (!winner) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Nu există un câștigător de afișat.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🏆 Castigatorul Final 🏆</Text>

      <Image source={imagesMap[winner.image]} style={styles.image} />
      <Text style={styles.name}>{winner.name}</Text>

      <DecisionTree rounds={rounds} winner={winner} />

      <View style={styles.buttonsContainer}>
        <Pressable style={styles.buttonRestart} onPress={onRestart}>
          <Text style={styles.buttonText}>🔁 Reia Clasamentul</Text>
        </Pressable>

        <Pressable style={styles.buttonStats} onPress={onViewStats}>
          <Text style={styles.buttonText}>📊 Vezi Statistici</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "#f2f2f2" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  image: { width: 150, height: 150, borderRadius: 15, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 15, color: "#333" },
  buttonsContainer: { flexDirection: "row", justifyContent: "space-around", width: "100%", marginTop: 20 },
  buttonRestart: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 10 },
  buttonStats: { backgroundColor: "#2196F3", padding: 12, borderRadius: 10 },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  text: { fontSize: 18, color: "#777" },
});

