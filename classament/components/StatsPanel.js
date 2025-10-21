import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function StatsPanel({ stats, onBack }) {
  const [storedStats, setStoredStats] = useState([]);

  // La montare: încărcăm datele din AsyncStorage
  useEffect(() => {
    loadStats();
  }, []);

  // Când primim noi statistici din App.js, actualizăm AsyncStorage
  useEffect(() => {
    if (stats.length > 0) {
      saveStats(stats);
    }
  }, [stats]);

  // Funcție pentru salvare în AsyncStorage
  const saveStats = async (data) => {
    try {
      await AsyncStorage.setItem("userStats", JSON.stringify(data));
      setStoredStats(data);
    } catch (error) {
      console.log("Eroare la salvare:", error);
    }
  };

  // Funcție pentru citire din AsyncStorage
  const loadStats = async () => {
    try {
      const saved = await AsyncStorage.getItem("userStats");
      if (saved) {
        setStoredStats(JSON.parse(saved));
      }
    } catch (error) {
      console.log("Eroare la încărcare:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Panou Statistici</Text>

      {storedStats.length === 0 ? (
        <Text style={styles.noData}>Nu există statistici salvate.</Text>
      ) : (
        <FlatList
          data={storedStats}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.username}>{item.name}</Text>
              <Text style={styles.choice}>A ales: {item.choice}</Text>
            </View>
          )}
        />
      )}

      <Pressable style={styles.buttonBack} onPress={onBack}>
        <Text style={styles.buttonText}>⬅️ Înapoi la Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  item: {
    backgroundColor: "#e0f7fa",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
  },
  username: {
    fontSize: 18,
    fontWeight: "bold",
  },
  choice: {
    fontSize: 16,
    color: "#333",
  },
  noData: {
    textAlign: "center",
    fontSize: 16,
    color: "#777",
    marginTop: 30,
  },
  buttonBack: {
    marginTop: 25,
    alignSelf: "center",
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
