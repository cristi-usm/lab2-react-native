
import React, { useEffect, useState } from "react";
import { View, Text, Image, FlatList, Pressable, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

import type { SavedResult } from "../types";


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



export default function StatsScreen() {
  const { userName } = useApp();
  const router = useRouter();

  const [data, setData] = useState<SavedResult | null>(null);


  useEffect(() => {
    const loadData = async () => {
      try {
        const key = `results:${userName}`;
        const stored = await AsyncStorage.getItem(key);
        if (stored) {
          const parsed: SavedResult = JSON.parse(stored);
          setData(parsed);
        } else {
          setData(null);
        }
      } catch {
        Alert.alert("Eroare", "Nu s-au putut prelua datele.");
      }
    };
    if (userName) loadData();
  }, [userName]);

  const handleReset = async () => {
    if (!userName) return;
    try {
      await AsyncStorage.removeItem(`results:${userName}`);
      setData(null);
      Alert.alert("Șters", "Rezultatele au fost resetate.");
    } catch {
      Alert.alert("Eroare", "Nu s-au putut șterge datele.");
    }
  };

  const handleBack = () => router.replace("./");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        Statistici pentru {userName ? <Text style={styles.bold}>{userName}</Text> : "utilizator necunoscut"}
      </Text>

      {!data ? (
        <View style={styles.emptyBox}>
          <Text style={styles.info}>Nu există statistici salvate pentru acest utilizator.</Text>
          <Pressable onPress={handleBack} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Înapoi la început</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.subtitle}>Ultimul câștigător:</Text>
            <Image
              source={imageMap[data.ranking.find((x) => x.id === data.winnerId)?.image ?? data.ranking[0].image]}
              style={styles.image}
              resizeMode="cover"
            />
            <Text style={styles.winnerName}>{data.winnerName}</Text>
            <Text style={styles.timestamp}>Salvat: {new Date(data.savedAt).toLocaleString()}</Text>
          </View>

          <Text style={styles.sectionTitle}>Clasamentul salvat:</Text>
          <FlatList
            data={data.ranking}
            keyExtractor={(it) => it.id}
            renderItem={({ item, index }) => (
              <View style={styles.rankRow}>
                <Text style={styles.rankIndex}>{index + 1}.</Text>
                <Image source={imageMap[item.image]} style={styles.rankImage} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.rankName}>{item.name}</Text>
                  <Text style={styles.rankScore}>Victorii: {item.score}</Text>
                </View>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Pressable onPress={handleReset} style={({ pressed }) => [styles.outlineBtn, pressed && styles.buttonPressed]}>
              <Text style={styles.outlineText}>Șterge rezultatele</Text>
            </Pressable>
            <Pressable onPress={handleBack} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
              <Text style={styles.buttonText}>Înapoi</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 16, color: "#111", marginBottom: 12 },
  bold: { fontWeight: "700" },
  info: { color: "#666", textAlign: "center", marginVertical: 8 },
  emptyBox: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  card: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    backgroundColor: "#fafafa",
    padding: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  subtitle: { fontSize: 12, color: "#6b7280", marginBottom: 4 },
  image: { width: 180, height: 120, borderRadius: 8, marginVertical: 6 },
  winnerName: { fontSize: 18, fontWeight: "700", color: "#111", marginBottom: 4 },
  timestamp: { fontSize: 12, color: "#666" },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#111", marginVertical: 8 },

  rankRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  rankIndex: { width: 24, textAlign: "right", marginRight: 2, color: "#555", fontWeight: "700" },
  rankImage: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, borderColor: "#eee" },
  rankName: { fontSize: 15, fontWeight: "700", color: "#111" },
  rankScore: { fontSize: 12, color: "#666", marginTop: 2 },

  footer: { flexDirection: "row", gap: 12, marginTop: 12 },
  button: {
    flex: 1,
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  outlineBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#3b82f6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  buttonText: { color: "#fff", fontWeight: "700" },
  outlineText: { color: "#3b82f6", fontWeight: "700" },
  buttonPressed: { opacity: 0.8 },
});
