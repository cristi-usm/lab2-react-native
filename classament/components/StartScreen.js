import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function StartScreen({ onStart }) {
  const [name, setName] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Introdu numele tau</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Cristi"
        value={name}
        onChangeText={setName}
      />
      <Pressable
        style={styles.button}
        onPress={() => name.trim() && onStart(name.trim())}
      >
        <Text style={styles.buttonText}>Incepe Clasamentul</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, width: "70%", marginBottom: 20 },
  button: { backgroundColor: "#4CAF50", padding: 10, borderRadius: 10 },
  buttonText: { color: "white", fontWeight: "bold" },
});
