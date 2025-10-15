import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { images } from "../data/images";

const ResultsScreen = ({ winner, onRestart }) => (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.title}>🏆 Câștigătorul este:</Text>
    <Image source={images[winner.id]} style={styles.image} />
    <Text style={styles.name}>{winner.name}</Text>
    <Text style={styles.desc}>{winner.description}</Text>
    <Pressable style={styles.button} onPress={onRestart}>
      <Text style={styles.btnText}>Reîncepe votarea</Text>
    </Pressable>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15, color: "#000" },
  image: { width: 250, height: 250, borderRadius: 15 },
  name: { fontSize: 22, fontWeight: "bold", marginVertical: 10, color: "#000" },
  desc: { textAlign: "center", fontSize: 16, color: "#555", marginBottom: 20 },
  button: { backgroundColor: "#3B82F6", padding: 10, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold" },
});

export default ResultsScreen;
