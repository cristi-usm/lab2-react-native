import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";
import VotingScreen from "./components/VotingScreen";
import ResultsScreen from "./components/ResultsScreen";
import StatsScreen from "./components/StatsScreen";
import { saveResult } from "./utils/storage";

export default function App() {
  const [username, setUsername] = useState("");
  const [winner, setWinner] = useState(null);
  const [showStats, setShowStats] = useState(false);
  const [startVoting, setStartVoting] = useState(false);

  const handleFinish = async (selected) => {
    await saveResult(username, selected);
    setWinner(selected);
  };

  const restart = () => {
    setWinner(null);
    setStartVoting(false);
  };

  // Ecran statistici
  if (showStats) return <StatsScreen onBack={() => setShowStats(false)} />;

  // Ecran introducere nume
  if (!startVoting)
    return (
      <View style={styles.container}>
        <Text style={styles.label}>Introdu numele tău:</Text>
        <TextInput
          style={styles.input}
          placeholder="Nume..."
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
        />
        <View style={{ marginBottom: 10, width: "80%" }}>
          <Button
            title="Începe votarea"
            onPress={() => {
              if (username.trim().length > 0) {
                setStartVoting(true);
              }
            }}
          />
        </View>
        <Button
          title="Vezi statistici"
          onPress={() => setShowStats(true)}
          color="#555"
        />
      </View>
    );

  // Ecran rezultat final
  if (winner) return <ResultsScreen winner={winner} onRestart={restart} />;

  // Ecran votare
  return (
    <VotingScreen key={winner ? "restart" : "first"} onFinish={handleFinish} />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: "100%",
    color: "#000",
    fontSize: 16,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
    color: "#000",
  },
});
