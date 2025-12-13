import { useState, useEffect } from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";
import { saveDayData, loadDayData } from "../utils/storage";

export default function DayCard({ habitKey, dateKey }) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    async function loadStatus() {
      const saved = await loadDayData(dateKey);
      if (saved && saved[habitKey]) setCompleted(saved[habitKey]);
    }
    loadStatus();
  }, []);

  async function toggleComplete() {
    const newValue = !completed;
    setCompleted(newValue);

    const saved = (await loadDayData(dateKey)) || {};
    saved[habitKey] = newValue;

    await saveDayData(dateKey, saved);
  }

  return (
    <Pressable
      onPress={toggleComplete}
      style={[styles.card, completed && styles.completed]}
    >
      <Text style={styles.text}>
        {completed ? "Completed ✔" : "Tap to complete"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#ffe7c7",
    alignItems: "center",
    marginVertical: 6,
  },
  completed: {
    backgroundColor: "#b7f7c1",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});
