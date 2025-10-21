import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import StartScreen from "./components/StartScreen";
import VoteScreen from "./components/VoteScreen";
import ResultScreen from "./components/ResultScreen";
import StatsPanel from "./components/StatsPanel.js";
import Header from "./components/Header";
import itemsData from "./assets/objects.json";

export default function App() {
  const [screen, setScreen] = useState("start");
  const [username, setUsername] = useState("");
  const [winner, setWinner] = useState(null);
  const [stats, setStats] = useState([]);
  const [roundHistory, setRoundHistory] = useState([]); // toate rundele

  let content;

  if (screen === "start") {
    content = (
      <StartScreen
        onStart={(name) => {
          setUsername(name);
          setScreen("vote");
          setRoundHistory([]); // reset la istoricul rundelor
        }}
      />
    );
  } else if (screen === "vote") {
    content = (
      <VoteScreen
        data={itemsData}
        onFinish={(finalWinner, rounds) => {
          setWinner(finalWinner);
          setRoundHistory(rounds);
          setStats((prev) => [
            ...prev.filter((s) => s.name !== username),
            { name: username, choice: finalWinner.name },
          ]);
          setScreen("result");
        }}
      />
    );
  } else if (screen === "result") {
    content = (
      <ResultScreen
        winner={winner}
        rounds={roundHistory}
        onRestart={() => setScreen("start")}
        onViewStats={() => setScreen("stats")}
      />
    );
  } else if (screen === "stats") {
    content = <StatsPanel stats={stats} onBack={() => setScreen("start")} />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={
          screen === "start"
            ? "Bine ai venit!"
            : screen === "vote"
            ? "Alege preferatul!"
            : screen === "result"
            ? "Rezultatul final"
            : "Statistici utilizatori"
        }
      />
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingTop: 40,
  },
});
