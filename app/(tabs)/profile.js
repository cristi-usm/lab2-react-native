import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";

import { loadDayData, loadHabits, saveHabits } from "../../utils/storage";

export default function ProfileScreen() {
  const [avatar, setAvatar] = useState(null);
  const [username, setUsername] = useState("Kathryne");
  const [motto, setMotto] = useState("Become 1% better every day 💡");

  const [totalCompleted, setTotalCompleted] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

  // ---------- LOAD USER DATA ----------
  useEffect(() => {
    loadUserData();
    calculateStats();
  }, []);

  async function loadUserData() {
    const savedAvatar = await AsyncStorage.getItem("USER_AVATAR");
    const savedName = await AsyncStorage.getItem("USER_NAME");
    const savedMotto = await AsyncStorage.getItem("USER_MOTTO");

    if (savedAvatar) setAvatar(savedAvatar);
    if (savedName) setUsername(savedName);
    if (savedMotto) setMotto(savedMotto);
  }

  // ---------- PICK AVATAR ----------
  async function pickAvatar() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;

    const img = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!img.canceled) {
      setAvatar(img.assets[0].uri);
      await AsyncStorage.setItem("USER_AVATAR", img.assets[0].uri);
    }
  }

  // ---------- STATS CALCULATION ----------
  async function calculateStats() {
    const habits = await loadHabits();
    if (!habits) return;

    let total = 0;
    let streak = 0;
    let longest = 0;

    const today = new Date();

    // Check 30 days back
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const key = d.toISOString().split("T")[0];

      const dayData = await loadDayData(key);

      if (dayData) {
        const completed = Object.values(dayData).filter((v) => v).length;
        total += completed;

        if (completed > 0) {
          streak++;
          if (streak > longest) longest = streak;
        } else {
          streak = 0;
        }
      }
    }

    setTotalCompleted(total);
    setCurrentStreak(streak);
    setLongestStreak(longest);
  }

  // ---------- SET NOTIFICATION TIME ----------
  async function setReminderTime() {
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      const req = await Notifications.requestPermissionsAsync();
      if (req.status !== "granted") {
        Alert.alert("Permission denied", "Cannot set notifications.");
        return;
      }
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "👋 Don't forget your habits!",
        body: "Make progress today 💪",
      },
      trigger: { hour: 20, minute: 0, repeats: true }, // 20:00
    });

    Alert.alert("Reminder Set", "Daily reminder at 20:00.");
  }

  // ---------- RESET PROGRESS ----------
  async function resetProgress() {
    Alert.alert(
      "Reset Progress?",
      "All streaks and habit progress will be erased.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            Alert.alert("Done", "Progress reset.");
          },
        },
      ]
    );
  }

  // RENDER UI
  return (
    <ScrollView style={styles.container}>

      {/* AVATAR */}
      <Pressable onPress={pickAvatar} style={styles.avatarContainer}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={{ color: "#999" }}>Add Photo</Text>
          </View>
        )}
      </Pressable>

      {/* NAME & MOTTO */}
      <Text style={styles.name}>{username}</Text>
      <Text style={styles.motto}>{motto}</Text>

      {/* STATS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Statistics</Text>

        <View style={styles.statRow}>
          <Text>Total completed:</Text>
          <Text style={styles.statValue}>{totalCompleted}</Text>
        </View>

        <View style={styles.statRow}>
          <Text>Current streak:</Text>
          <Text style={styles.statValue}>{currentStreak} days</Text>
        </View>

        <View style={styles.statRow}>
          <Text>Longest streak:</Text>
          <Text style={styles.statValue}>{longestStreak} days</Text>
        </View>
      </View>

      {/* ACHIEVEMENTS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏅 Achievements</Text>

        <Text>
          🔥 Completed 50 habits  
        </Text>
        <Text>
          🎯 7-day streak  
        </Text>
        <Text>
          📘 10 days of reading  
        </Text>
      </View>

      {/* SETTINGS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚙️ Settings</Text>

        <Pressable style={styles.btn} onPress={setReminderTime}>
          <Text style={styles.btnText}>Set Daily Reminder (20:00)</Text>
        </Pressable>

        <Pressable style={[styles.btn, { backgroundColor: "#ff4d4d" }]} onPress={resetProgress}>
          <Text style={styles.btnText}>Reset All Progress</Text>
        </Pressable>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flex: 1 },
  avatarContainer: { alignSelf: "center", marginTop: 10 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  name: { fontSize: 24, fontWeight: "700", textAlign: "center", marginTop: 10 },
  motto: { fontSize: 14, textAlign: "center", color: "#777", marginBottom: 20 },

  section: {
    backgroundColor: "#fafafa",
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },

  statRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  statValue: { fontWeight: "700" },

  btn: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: { color: "white", textAlign: "center", fontWeight: "600" },
});
