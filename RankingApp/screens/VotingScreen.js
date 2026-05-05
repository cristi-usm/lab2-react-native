import React from 'react';
import { View, Text, Pressable, Image, StyleSheet, ScrollView } from 'react-native';

const COLORS = {
  bg: '#FAE5C0',
  brownDark: '#7B3F00',
  brownMid: '#5C3A1E',
  blue: '#2196F3',
  white: '#FFFFFF',
  cardBg: '#FAEBD7',
  cardBorder: '#C8A06A',
};

export default function VotingScreen({ match, onPick, matchesDone, totalMatches }) {
  if (!match) return null;
  const [itemA, itemB] = match;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.progress}>Match {matchesDone + 1} / {totalMatches}</Text>
      <Text style={styles.title}>Who do you prefer?</Text>
      <View style={styles.row}>
        <LanguageCard item={itemA} onPick={onPick} />
        <Text style={styles.vs}>VS</Text>
        <LanguageCard item={itemB} onPick={onPick} />
      </View>
    </ScrollView>
  );
}

function LanguageCard({ item, onPick }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]} onPress={() => onPick(item)}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FAE5C0',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  progress: {
    fontSize: 14,
    color: COLORS.brownMid,
    marginBottom: 8,
    fontWeight: '600',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.brownDark,
    marginBottom: 32,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  vs: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.brownDark,
  },
  card: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 10,
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  image: {
    width: 90,
    height: 90,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.brownDark,
    textAlign: 'center',
  },
  description: {
    fontSize: 12,
    color: COLORS.brownMid,
    textAlign: 'center',
    lineHeight: 18,
  },
});
