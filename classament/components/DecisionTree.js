import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { imagesMap } from "../assets/images";

export default function DecisionTree({ rounds, winner }) {
  if (!rounds || rounds.length === 0) {
    return <Text style={styles.noData}>Nu exista alegeri de afisat.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Arborele Alegerilor</Text>

      {rounds.map((round, rIndex) => (
        <View key={rIndex} style={styles.round}>
          <Text style={styles.roundTitle}>Runda {rIndex + 1}</Text>

          {round?.map((match, mIndex) => (
            <View key={mIndex} style={styles.matchContainer}>
              <View style={styles.match}>
                {match.choices.map((choice, cIndex) => (
                  <View key={cIndex} style={styles.choiceContainer}>
                    <Image source={imagesMap[choice.image]} style={styles.choiceImage} />
                    <Text style={styles.choiceText}>{choice.name}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.winnerContainer}>
                <Image source={imagesMap[match.winner.image]} style={styles.winnerImage} />
                <Text style={styles.winnerText}>{match.winner.name}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.finalContainer}>
        <Text style={styles.finalTitle}>🏆 Castigator Final 🏆</Text>
        <Image source={imagesMap[winner.image]} style={styles.finalImage} />
        <Text style={styles.finalText}>{winner.name}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  round: { marginBottom: 25, width: "100%", alignItems: "center" },
  roundTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  matchContainer: { marginBottom: 20, alignItems: "center" },
  match: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: "#e0f7fa",
    padding: 10,
    borderRadius: 8,
    minWidth: 200,
  },
  choiceContainer: { alignItems: "center", margin: 6 },
  choiceImage: { width: 60, height: 60, borderRadius: 8, marginBottom: 4 },
  choiceText: { fontSize: 14, fontWeight: "500", textAlign: "center" },
  winnerContainer: { marginTop: 6, alignItems: "center" },
  winnerImage: { width: 50, height: 50, borderRadius: 8, marginBottom: 2 },
  winnerText: { fontSize: 14, fontWeight: "700", color: "#4CAF50", textAlign: "center" },
  finalContainer: { marginTop: 25, alignItems: "center" },
  finalTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  finalImage: { width: 80, height: 80, borderRadius: 10, marginBottom: 6 },
  finalText: { fontSize: 18, fontWeight: "bold", textAlign: "center", color: "#2196F3" },
  noData: { fontSize: 16, color: "#777", textAlign: "center" },
});
