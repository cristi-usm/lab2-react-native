import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { loadHabits, saveHabits } from "../../utils/storage";

export default function ManageHabits() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const saved = await loadHabits();
    if (saved) setHabits(saved);
  }

  // Adaugă un obicei nou
  async function addHabit() {
    if (newHabit.trim() === "") return;

    const updated = [...habits, { name: newHabit, streak: 0 }];
    setHabits(updated);
    await saveHabits(updated);

    setNewHabit("");
  }

  // Șterge un obicei
  async function deleteHabit(index) {
    Alert.alert(
      "Delete Habit",
      "Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const updated = habits.filter((_, i) => i !== index);
            setHabits(updated);
            await saveHabits(updated);
          },
        },
      ]
    );
  }

  // Editează un obicei
  async function updateHabitName(index, text) {
    const updated = [...habits];
    updated[index].name = text;
    setHabits(updated);
    await saveHabits(updated);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Manage Habits</Text>

      {/* ADD NEW HABIT */}
      <View style={styles.addBox}>
        <TextInput
          value={newHabit}
          onChangeText={setNewHabit}
          placeholder="New habit..."
          style={styles.input}
        />
        <TouchableOpacity onPress={addHabit} style={styles.addBtn}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* LISTA DE HABITS */}
      {habits.map((h, index) => (
        <View key={index} style={styles.habitRow}>
          <TextInput
            style={styles.habitInput}
            value={h.name}
            onChangeText={(text) => updateHabitName(index, text)}
          />

          <TouchableOpacity
            onPress={() => deleteHabit(index)}
            style={styles.deleteBtn}
          >
            <Text style={styles.deleteText}>✕</Text>
          </TouchableOpacity>
        </View>
      ))}

      <View style={{ height: 50 }} />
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

  addBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
    marginRight: 8,
  },
  addBtn: {
    backgroundColor: "#4caf50",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  addBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  habitRow: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  habitInput: {
    flex: 1,
    fontSize: 16,
  },
  deleteBtn: {
    marginLeft: 10,
    paddingHorizontal: 10,
  },
  deleteText: {
    color: "#ff4d4d",
    fontSize: 22,
    fontWeight: "900",
  },
});
