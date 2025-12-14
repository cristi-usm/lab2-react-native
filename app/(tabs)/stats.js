import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { loadDayData, loadHabits } from "../../utils/storage";

export default function Stats() {
  const [stats, setStats] = useState({
    avgWeek: 0,
    bestDay: null,
    worstDay: null,
    perfectDays: 0,
    totalCompleted: 0,
  });

  useEffect(() => {
    computeStats();
  }, []);

  async function computeStats() {
    const habits = await loadHabits();
    if (!habits) return;

    const habitCount = habits.length;

    let last7 = [];
    let perfect = 0;
    let totalCompleted = 0;

    for (let i = 0; i < 30; i++) {
      const day = new Date();
      day.setDate(day.getDate() - i);
      const key = day.toISOString().split("T")[0];

      const saved = await loadDayData(key);

      if (!saved) continue;

      const total = Object.values(saved).length;
      const completed = Object.values(saved).filter(Boolean).length;
      const percent = Math.round((completed / total) * 100);

      // adaugăm la ultimele 7 zile
      if (i < 7) last7.push(percent);

      // perfect days
      if (percent === 100) perfect++;

      totalCompleted += completed;
    }

    // Average 7 days
    const avgWeek =
      last7.length > 0
        ? Math.round(last7.reduce((a, b) => a + b, 0) / last7.length)
        : 0;

    const bestDay = last7.length > 0 ? Math.max(...last7) : null;
    const worstDay = last7.length > 0 ? Math.min(...last7) : null;

    setStats({
      avgWeek,
      bestDay,
      worstDay,
      perfectDays: perfect,
      totalCompleted,
    });
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Statistics</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Average (Last 7 Days)</Text>
        <Text style={styles.value}>{stats.avgWeek}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Best Day (Last 7 Days)</Text>
        <Text style={styles.value}>
          {stats.bestDay !== null ? stats.bestDay + "%" : "—"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Worst Day (Last 7 Days)</Text>
        <Text style={styles.value}>
          {stats.worstDay !== null ? stats.worstDay + "%" : "—"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Total Perfect Days</Text>
        <Text style={styles.value}>{stats.perfectDays}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Total Habits Completed</Text>
        <Text style={styles.value}>{stats.totalCompleted}</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef6e4",
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: "#777",
  },
  value: {
    fontSize: 26,
    fontWeight: "800",
    marginTop: 6,
  },
});
