import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { RankingContext } from '../context/RankingContext';

const StartScreen = ({ onStart }) => {
  const { userName, setUserName } = useContext(RankingContext);
  const [nameInput, setNameInput] = useState(userName || '');

  const handleStartPress = () => {
    if (nameInput.trim() === '') {
      Alert.alert('Eroare', 'Te rugăm să introduci un nume.');
      return;
    }
    setUserName(nameInput.trim()); // salvăm numele în context
    onStart(); // trecem la VotingScreen și resetăm turneul
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Pick one</Text>
      <Text style={styles.subtitle}>Cum te numesti maestre?</Text>
      <TextInput
        style={styles.input}
        value={nameInput}
        onChangeText={setNameInput}
        placeholder="Nume utilizator"
      />
      <Pressable style={styles.button} onPress={handleStartPress}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
    </View>
  );
};

export default StartScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  subtitle: { fontSize: 18, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: '80%',
    padding: 10,
    fontSize: 16,
    marginBottom: 20,
  },
  button: { backgroundColor: '#28a745', padding: 15, borderRadius: 8, width: '50%' },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' },
});
