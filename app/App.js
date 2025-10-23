import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import flowers from './data/flowers.json';
import VotePair from './components/VotePair';
import FinalResult from './components/FinalResult';

export default function App() {
  const [round, setRound] = useState(0);
  const [pairs, setPairs] = useState(makePairs(flowers));
  const [ranking, setRanking] = useState([]);
  const [currentPair, setCurrentPair] = useState(pairs[0]);
  const [finished, setFinished] = useState(false);

  function makePairs(items) {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    const pairs = [];
    for (let i = 0; i < shuffled.length; i += 2) {
      pairs.push([shuffled[i], shuffled[i + 1]]);
    }
    return pairs;
  }

  const handleVote = (winner) => {
    const newRanking = [...ranking, winner];
    const nextRound = round + 1;
    if (nextRound < pairs.length) {
      setRound(nextRound);
      setCurrentPair(pairs[nextRound]);
      setRanking(newRanking);
    } else {
      setRanking([...newRanking].sort((a, b) => a.name.localeCompare(b.name)));
      setFinished(true);
    }
  };

  if (finished) return <FinalResult ranking={ranking} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alege floarea preferată</Text>
      <VotePair pair={currentPair} onVote={handleVote} />
      <Text style={styles.round}>Comparatie {round + 1} / {pairs.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fef6f9',
    padding: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  round: {
    marginTop: 20,
    fontSize: 16,
    color: '#777',
  },
});