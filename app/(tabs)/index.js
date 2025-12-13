import { useEffect, useState, useRef } from "react";
import {
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
  View,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import HabitRow from "../../components/HabitRow";
import { loadHabits, saveHabits, loadDayData } from "../../utils/storage";
import * as Notifications from "expo-notifications";

export default function Index() {
  const [habits, setHabits] = useState([]);

  const dateKey = new Date().toISOString().split("T")[0];

  // ----------------------
  //  POPUP #1 – Welcome popup
  // ----------------------
  const [showWelcomePopup, setShowWelcomePopup] = useState(true);

  const welcomeMessages = [
    "It's okay to rest. Productivity does not define your worth.",
    "Be gentle with yourself — growth takes time.",
    "You don’t need to be productive every day.",
    "Taking care of your mental health is a priority, not an option — everything else can wait.",
    "Your value isn’t measured by constant productivity — rest, heal, and come back when your mind feels safe."
  ];

  const randomWelcome =
    welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];

  // ----------------------
  // POPUP #2 – Success popup after SAVE
  // ----------------------
  const [showSavePopup, setShowSavePopup] = useState(false);
  const saveScale = useRef(new Animated.Value(0.5)).current;

  const successMessages = [
    "You're doing a great job! Keep going! 💪",
    "Amazing! Consistency is your superpower ✨",
    "Small steps every day lead to big results 🌱",
    "Proud of you — you’re making progress ❤️",
  ];

  const randomSuccess =
    successMessages[Math.floor(Math.random() * successMessages.length)];

  // ----------------------
  // Load habits on start
  // ----------------------
  useEffect(() => {
    async function load() {
      const saved = await loadHabits();

      if (!saved || saved.length === 0) {
        const DEFAULT_HABITS = [
          { name: "Drink Water", streak: 0 },
          { name: "Morning Stretch", streak: 0 },
          { name: "Eat Healthy", streak: 0 },
          { name: "Go to Bed Early", streak: 0 },
          { name: "Meditate 10 Minutes", streak: 0 },
          { name: "Gratitude List", streak: 0 },
          { name: "Journal", streak: 0 },
          { name: "Limit Phone Use", streak: 0 },
          { name: "Plan Tomorrow", streak: 0 },
          { name: "Read 10 Minutes", streak: 0 },
        ];

        await saveHabits(DEFAULT_HABITS);
        setHabits(DEFAULT_HABITS);
      } else {
        setHabits(saved);
      }
    }

    load();
  }, []);

  // ----------------------
  // Trigger Save Popup
  // ----------------------
  function triggerSavePopup() {
    setShowSavePopup(true);
    saveScale.setValue(0.5);

    Animated.timing(saveScale, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }

  // ----------------------
  // Update Streaks
  // ----------------------
  async function updateStreaks() {
    const today = await loadDayData(dateKey);

    if (!today) {
      triggerSavePopup();
      return;
    }

    const updated = habits.map((habit) => {
      const done = today[habit.name] === true;
      return {
        ...habit,
        streak: done ? (habit.streak || 0) + 1 : habit.streak || 0,
      };
    });

    setHabits(updated);
    await saveHabits(updated);

    triggerSavePopup();
  }

  // ----------------------
  // Daily Notification
  // ----------------------
  async function scheduleDailyReminder() {
    const { status } = await Notifications.getPermissionsAsync();

    if (status !== "granted") {
      const req = await Notifications.requestPermissionsAsync();
      if (req.status !== "granted") {
        Alert.alert("Permission needed", "Enable notifications from settings.");
        return;
      }
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "✨ Habit Reminder",
        body: "Don't forget to complete your habits today! 💪",
        sound: true,
      },
      trigger: {
        hour: 21,
        minute: 0,
        repeats: true,
      },
    });

    Alert.alert("Done", "Daily reminder set at 21:00");
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>

      <ScrollView style={{ flex: 1 }}>
        {habits.map((habit, index) => (
          <HabitRow key={index} habit={habit} dateKey={dateKey} />
        ))}
      </ScrollView>

      <Pressable
        onPress={scheduleDailyReminder}
        style={[styles.saveBtn, { backgroundColor: "#2563eb" }]}
      >
        <Text style={styles.saveText}>Enable Daily Reminder</Text>
      </Pressable>

      <Pressable
        onPress={updateStreaks}
        style={[styles.saveBtn, { backgroundColor: "#ff8a00" }]}
      >
        <Text style={styles.saveText}>Save Today's Progress</Text>
      </Pressable>

      {/* WELCOME POPUP (shows only on app start) */}
      {showWelcomePopup && (
        <View style={styles.popupOverlay}>
          <View style={styles.popupBox}>
            <Text style={styles.popupText}>{randomWelcome}</Text>
            <Pressable
              style={styles.popupButton}
              onPress={() => setShowWelcomePopup(false)}
            >
              <Text style={styles.popupButtonText}>OK</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* SUCCESS POPUP after SAVE */}
      {showSavePopup && (
        <View style={styles.popupOverlay}>
          <Animated.View
            style={[styles.popupBox, { transform: [{ scale: saveScale }] }]}
          >
            <Text style={styles.popupText}>{randomSuccess}</Text>
            <Pressable
              style={styles.popupButton}
              onPress={() => setShowSavePopup(false)}
            >
              <Text style={styles.popupButtonText}>Nice!</Text>
            </Pressable>
          </Animated.View>
        </View>
      )}
    </SafeAreaView>
  );
}

// ---------------------------
// STYLES
// ---------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef6e4",
    paddingHorizontal: 18,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 10,
  },
  saveBtn: {
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginVertical: 8,
  },
  saveText: {
    fontSize: 18,
    fontWeight: "700",
    color: "white",
  },

  popupOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  popupBox: {
    backgroundColor: "white",
    padding: 25,
    width: "80%",
    borderRadius: 20,
    alignItems: "center",
  },
  popupText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
    fontWeight: "500",
    lineHeight: 22,
  },
  popupButton: {
    backgroundColor: "#ff8a00",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  popupButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});
