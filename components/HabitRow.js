import { useEffect, useState, useRef } from "react";
import { View, Text, Pressable, StyleSheet, Animated } from "react-native";
import { loadDayData, saveDayData } from "../utils/storage";

export default function HabitRow({ habit, dateKey }) {
  const [checked, setChecked] = useState(false);
  const streakScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    async function load() {
      const data = await loadDayData(dateKey);
      setChecked(data?.[habit.name] === true);
    }
    load();
  }, [dateKey, habit.name]);

  useEffect(() => {
    if ((habit.streak || 0) > 0) {
      streakScale.setValue(1);
      Animated.sequence([
        Animated.spring(streakScale, {
          toValue: 1.25,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.spring(streakScale, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [habit.streak]);

  async function toggle() {
    const newValue = !checked;
    setChecked(newValue);

    const existing = (await loadDayData(dateKey)) || {};
    const updated = { ...existing, [habit.name]: newValue };

    await saveDayData(dateKey, updated);
  }

  return (
    <Pressable onPress={toggle} style={styles.row}>
      <View>
        <Text style={styles.name}>{habit.name}</Text>

        <Animated.Text
          style={[
            styles.streak,
            { transform: [{ scale: streakScale }] },
          ]}
        >
          Streak: {habit.streak || 0} day
          {(habit.streak || 0) === 1 ? "" : "s"}
        </Animated.Text>
      </View>

      <View style={[styles.checkbox, checked && styles.checkboxActive]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: "#fff",
    padding: 16,
    marginVertical: 8,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  streak: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#444",
  },
  checkboxActive: {
    backgroundColor: "#ff8a00",
    borderColor: "transparent",
  },
});
