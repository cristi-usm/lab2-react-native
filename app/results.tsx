import React, { useEffect, useMemo } from "react";
import { View, Text, Image, FlatList, Pressable, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useApp } from "../context/AppContext";
import type { RankedItem, MatchHistory } from "../types";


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




export default function ResultsScreen() {
  const router = useRouter();
  const { userName } = useApp();

  const params = useLocalSearchParams<{
    user?: string;
    winnerId?: string;
    ranking?: string; 
    history?: string; 
  }>();

  const ranking: RankedItem[] = useMemo(() => {
    try {
      return params.ranking ? JSON.parse(params.ranking as string) : [];
    } catch {
      return [];
    }
  }, [params.ranking]);

  const history: MatchHistory[] = useMemo(() => {
    try {
      return params.history ? JSON.parse(params.history as string) : [];
    } catch {
      return [];
    }
  }, [params.history]);

  const winner = ranking[0];

  useEffect(() => {
    const save = async () => {
      try {
        const nameKey = (params.user || userName || "").trim();
        if (!nameKey) return;

        const payload = {
          user: nameKey,
          winnerId: params.winnerId,
          winnerName: winner?.name ?? null,
          ranking,
          history,
          savedAt: new Date().toISOString(),
        };

        await AsyncStorage.setItem(`results:${nameKey}`, JSON.stringify(payload));
      } catch {
        Alert.alert("Eroare", "Nu s-a putut salva rezultatul.");
      }
    };
    if (ranking.length) save();
  }, [params.user, userName, params.winnerId, ranking, history,winner?.name]);

  const goStats = () => router.push("./stats");
  const restart = () => router.replace("./vote");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        {params.user || userName ? `Utilizator: ${params.user || userName}` : "Utilizator necunoscut"}
      </Text>

      {winner ? (
        <View style={styles.winnerCard}>
          <Image source={imageMap[winner.image]} style={styles.winnerImage} resizeMode="cover" />
          <View style={styles.winnerBody}>
            <Text style={styles.winnerTitle}>Câștigător</Text>
            <Text style={styles.winnerName}>{winner.name}</Text>
            <Text style={styles.winnerDesc}>{winner.description}</Text>
          </View>
        </View>
      ) : (
        <Text style={styles.info}>Nu există câștigător. Reîncearcă votarea.</Text>
      )}

      <Text style={styles.sectionTitle}>Clasamentul tău</Text>
      <FlatList
        data={ranking}
        keyExtractor={(it) => it.id}
        contentContainerStyle={{ paddingBottom: 24 }}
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
        ListEmptyComponent={<Text style={styles.info}>Nu există date în clasament.</Text>}
      />

      <View style={styles.footer}>
        <Pressable onPress={goStats} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonText}>Vezi statistici</Text>
        </Pressable>
        <Pressable onPress={restart} style={({ pressed }) => [styles.outlineBtn, pressed && styles.buttonPressed]}>
          <Text style={styles.outlineText}>Reîncepe votarea</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 14, color: "#555", marginBottom: 12 },
  info: { color: "#666", textAlign: "center", marginVertical: 8 },
  winnerCard: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fafafa",
    marginBottom: 16,
  },
  winnerImage: { width: "100%", height: 200 },
  winnerBody: { padding: 12, gap: 6 },
  winnerTitle: { fontSize: 12, color: "#6b7280", fontWeight: "700" },
  winnerName: { fontSize: 18, fontWeight: "700", color: "#111" },
  winnerDesc: { fontSize: 14, color: "#444" },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#111", marginBottom: 8 },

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

  footer: { flexDirection: "row", gap: 12, marginTop: 8 },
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
