import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Item } from '../hooks/useTournamentLogic';

type TournamentScreenProps = {
  currentPair: Item[];
  onVote: (winner: Item, loser: Item) => void;
};

export const TournamentScreen = ({ currentPair, onVote }: TournamentScreenProps) => {
  if (currentPair.length < 2) return null;

  const [itemA, itemB] = currentPair;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alege favoritul!</Text>

      <View style={styles.optionsContainer}>
        <Pressable style={styles.optionCard} onPress={() => onVote(itemA, itemB)}>
          <Image source={itemA.image} style={styles.image} />
          <Text style={styles.carName}>{itemA.name}</Text>
        </Pressable>

        <Text style={styles.vsText}>VS</Text>

        <Pressable style={styles.optionCard} onPress={() => onVote(itemB, itemA)}>
          <Image source={itemB.image} style={styles.image} />
          <Text style={styles.carName}>{itemB.name}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  optionsContainer: { alignItems: 'center' },
  optionCard: { padding: 10, borderWidth: 1, marginBottom: 10, width: '100%', alignItems: 'center' },
  image: { width: 150, height: 100, marginBottom: 10 },
  carName: { fontSize: 18 },
  vsText: { fontSize: 20, marginVertical: 10 },
});
