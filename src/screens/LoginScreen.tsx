import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { UserContext } from '../context/UserContext';

type LoginScreenProps = {
  onLogin: () => void;
  onViewStats: () => void;
};

export const LoginScreen = ({ onLogin, onViewStats }: LoginScreenProps) => {
  const userCtx = useContext(UserContext);
  const [name, setName] = useState('');

  const handleStart = () => {
    if (name.trim()) {
      userCtx?.setUsername(name.trim());
      onLogin();
    } else {
      alert('Vă rugăm să introduceți un nume!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Masina preferata</Text>
      <Text style={styles.subtitle}>Care masina e cea mai buna?</Text>

      <TextInput
        style={styles.input}
        placeholder="Numele tău"
        value={name}
        onChangeText={setName}
      />

      <Pressable style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Începe Turneul</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={onViewStats}>
        <Text style={styles.buttonText}>Vezi Statistici</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  button: { backgroundColor: 'blue', padding: 10, marginBottom: 10 },
  buttonText: { color: 'white', textAlign: 'center' }
});
