import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

export default function IndexScreen() {
  const router = useRouter();
  const { userName, setUserName } = useApp();

  const [name, setName] = useState<string>(userName ?? "");
  const trimmed = useMemo(() => name.trim(), [name]);
  const isDisabled = trimmed.length < 2; 

  const start = () => {
    if (isDisabled) return;
    setUserName(trimmed);
    router.push("./vote");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bine ai venit!</Text>
      <Text style={styles.subtitle}>
        Introdu numele tău pentru a alege cea mai bună mâncare tradițională!
      </Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Numele tău"
        autoCapitalize="words"
        autoCorrect={false}
        returnKeyType="done"
        onSubmitEditing={start}
        style={styles.input}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Începe votarea"
        onPress={start}
        disabled={isDisabled}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          isDisabled && styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>Începe</Text>
      </Pressable>

      {userName ? (
        <Text style={styles.hint}>
          Ultimul utilizator: <Text style={styles.hintBold}>{userName}</Text>
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 80,
    gap: 16,
    backgroundColor: "#fff",
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
    textAlign:"center"

  },
  subtitle: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },
  button: {
    marginTop: 8,
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonDisabled: {
    backgroundColor: "#a5b4fc",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  hint: {
    marginTop: 8,
    color: "#666",
    fontSize: 13,
  },
  hintBold: {
    fontWeight: "700",
    color: "#111",
  },
});
