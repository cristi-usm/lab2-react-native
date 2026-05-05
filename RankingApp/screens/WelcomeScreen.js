import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';

const COLORS = {
  bg: '#FAE5C0',
  brownDark: '#7B3F00',
  brownMid: '#5C3A1E',
  blue: '#2196F3',
  white: '#FFFFFF',
  inputBorder: '#7B3F00',
};

export default function WelcomeScreen({ onStart }) {
  const { username, setUsername, allResults } = useApp();
  const [name, setName] = useState(username);

  function handleStart() {
    const trimmed = name.trim();
    if (!trimmed) return;
    setUsername(trimmed);
    const existing = allResults.find(r => r.username === trimmed);
    onStart(trimmed, existing || null);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>{"Let's find\nyour favourite\nlanguage!"}</Text>
        <Text style={styles.subtitle}>But first, please tell me your name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor="#BBA070"
          onSubmitEditing={handleStart}
          returnKeyType="done"
        />
        <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={handleStart}>
          <Text style={styles.buttonText}>START</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    gap: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.brownDark,
    textAlign: 'center',
    lineHeight: 44,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.brownMid,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.inputBorder,
    paddingVertical: 8,
    fontSize: 18,
    color: COLORS.brownDark,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});
