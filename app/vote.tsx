import React, { useEffect, useMemo, useRef } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";
import Card from "../components/Card";
import itemsData from "../assets/items.json";
import { shuffle } from "../lib/shuffle";
import { useRanking } from "../hooks/useRanking";
import type { Item } from "../types";

const imageMap: Record<string, any> = {
  "../assets/images/mamaliga.webp": require("../assets/images/mamaliga.webp"),
  "../assets/images/friptura.jpg": require("../assets/images/friptura.jpg"),
  "../assets/images/sarmale.webp": require("../assets/images/sarmale.webp"),
  "../assets/images/placinta.jpg": require("../assets/images/placinta.jpg"),
  "../assets/images/ciorbamiel.jpg": require("../assets/images/ciorbamiel.jpg"),
  "../assets/images/zeama.webp": require("../assets/images/zeama.webp"),
  "../assets/images/racitura.webp": require("../assets/images/racitura.webp"),
  "../assets/images/peste.jpg": require("../assets/images/peste.jpg"),
  "../assets/images/coltunasi.jpg": require("../assets/images/coltunasi.jpg"),
  "../assets/images/miel.jpg": require("../assets/images/miel.jpg"),
};

export default function VoteScreen() {
  const router = useRouter();
  const { userName } = useApp();

  const allItems = useMemo<Item[]>(
    () => shuffle((itemsData as Item[]).slice()),
    []
  );

  const {
    left,
    right,
    pairIndex,
    totalPairs,
    isFinished,
    winner,
    ranking,
    history,
    choose,
  } = useRanking(allItems);

  const navigatedRef = useRef(false);
  useEffect(() => {
    if (!navigatedRef.current && isFinished && winner) {
      navigatedRef.current = true;
      router.replace({
        pathname: "./results", 
        params: {
          user: userName ?? "",
          winnerId: winner.id,
          ranking: JSON.stringify(ranking),
          history: JSON.stringify(history),
        },
      });
    }
  }, [isFinished, winner, ranking, history, router, userName]);

  if (!left) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Se pregătește următoarea rundă...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {userName ? `Utilizator: ${userName}` : "Fără nume"} • Runda curentă
      </Text>

      <View style={styles.pair}>
        <Card
          item={left}
          imageSource={imageMap[left.image]}
          onPress={() => choose(left, right)}
        />
        <Text style={styles.vs}>VS</Text>
        {right ? (
          <Card
            item={right}
            imageSource={imageMap[right.image]}
            onPress={() => choose(right, left)}
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.info}>Element fără adversar (trece automat)</Text>
          </View>
        )}
      </View>

      <Text style={styles.progress}>
        Meci {Math.min(pairIndex + 1, totalPairs)} / {totalPairs}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 14, color: "#555", marginBottom: 8 },
  pair: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 8,
  },
  vs: { fontSize: 18, fontWeight: "700", color: "#999", width: 32, textAlign: "center" },
  placeholder: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    height: 240,
    alignItems: "center",
    justifyContent: "center",
  },
  info: { color: "#666" },
  progress: { marginTop: 12, color: "#444", textAlign: "center" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
});
