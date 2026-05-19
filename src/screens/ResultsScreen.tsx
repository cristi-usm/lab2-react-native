import React, { useContext, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Image, ScrollView } from 'react-native';
import { Item, HistoryItem } from '../hooks/useTournamentLogic';
import { UserContext } from '../context/UserContext';

type ResultsScreenProps = {
  winner: Item;
  history: HistoryItem[];
  onRestart: () => void;
  onHome: () => void;
};

export const ResultsScreen = ({ winner, history, onRestart, onHome }: ResultsScreenProps) => {
  const userCtx = useContext(UserContext);

  useEffect(() => {
    if (winner && userCtx) {
      userCtx.saveUserResult(winner.name);
    }
  }, [winner]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Campionul Suprem!</Text>

      <View style={styles.winnerCard}>
        <Image source={winner.image} style={styles.image} />
        <Text style={styles.winnerName}>{winner.name}</Text>
        <Text style={styles.description}>{winner.description}</Text>
      </View>

      <Text style={styles.historyTitle}>Traseul Selecțiilor:</Text>
      {history.map((item, index) => (
        <View key={index} style={styles.historyCard}>
          <Text style={styles.roundText}>Runda {item.round}</Text>
          <Text style={styles.matchup}>
            {item.optionA} vs {item.optionB}
          </Text>
          <Text style={styles.chosen}>Ales: {item.chosen}</Text>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={onRestart}>
          <Text style={styles.buttonText}>Joacă din nou</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={onHome}>
          <Text style={styles.buttonText}>Înapoi la Meniu</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  content: { paddingBottom: 40 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  winnerCard: { alignItems: 'center', marginBottom: 20 },
  image: { width: 200, height: 150, marginBottom: 10 },
  winnerName: { fontSize: 20, fontWeight: 'bold' },
  description: { textAlign: 'center', marginVertical: 10 },
  historyTitle: { fontSize: 18, marginTop: 10, marginBottom: 5 },
  historyCard: { padding: 10, borderWidth: 1, marginBottom: 5 },
  roundText: { fontWeight: 'bold' },
  matchup: { marginVertical: 5 },
  chosen: { color: 'blue' },
  buttonContainer: { marginTop: 20 },
  button: { backgroundColor: 'blue', padding: 10, marginBottom: 10 },
  buttonText: { color: 'white', textAlign: 'center' }
});
