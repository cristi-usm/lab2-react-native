import { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import ItemCard from '../components/ItemCard';
import AppButton from '../components/AppButton';
import { useRanking } from '../context/RankingContext';
import useTournament from '../hooks/useTournament';

/**
 * VotingScreen — head-to-head voting.
 * Shows the current pair, accepts a tap on the chosen ItemCard,
 * and renders the live "matches so far" history below using FlatList.
 *
 * When the bracket finishes, we save the result to history and
 * navigate to ResultsScreen.
 */
export default function VotingScreen() {
  const { items, userName, saveResult, setScreen } = useRanking();
  const {
    currentMatch,
    pickWinner,
    isFinished,
    champion,
    matchHistory,
    roundLabel,
    buildFinalRanking,
  } = useTournament(items);

  // useEffect: when tournament finishes, persist the result and navigate.
  useEffect(() => {
    if (isFinished && champion) {
      const ranking = buildFinalRanking();
      saveResult(userName, {
        winner: champion,
        podium: ranking.slice(0, 3),
        ranking,
        matches: matchHistory,
      });
      setScreen('results');
    }
  }, [isFinished]);

  if (!currentMatch) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Se finalizează clasamentul...</Text>
      </View>
    );
  }

  const { left, right, matchIndex, totalInRound } = currentMatch;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.user}>Bună, {userName}!</Text>
        <Text style={styles.round}>{roundLabel()}</Text>
        <Text style={styles.progress}>
          Meci {matchIndex + 1} din {totalInRound}
        </Text>
      </View>

      <Text style={styles.question}>Care e mai bun?</Text>

      <View style={styles.matchup}>
        <ItemCard item={left} onPress={pickWinner} />
        <View style={styles.vsRow}>
          <View style={styles.line} />
          <Text style={styles.vs}>VS</Text>
          <View style={styles.line} />
        </View>
        <ItemCard item={right} onPress={pickWinner} />
      </View>

      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Selecții făcute ({matchHistory.length})</Text>
        {matchHistory.length === 0 ? (
          <Text style={styles.empty}>Niciun meci finalizat încă.</Text>
        ) : (
          <FlatList
            data={[...matchHistory].reverse()}
            keyExtractor={(_, idx) => `match-${idx}`}
            scrollEnabled={false}
            renderItem={({ item, index }) => (
              <View style={styles.historyRow}>
                <Text style={styles.historyIndex}>
                  #{matchHistory.length - index}
                </Text>
                <Text style={styles.historyText}>
                  <Text style={styles.winnerText}>{item.winner.name}</Text>
                  <Text> a învins </Text>
                  <Text style={styles.loserText}>{item.loser.name}</Text>
                </Text>
              </View>
            )}
          />
        )}
      </View>

      <AppButton
        title="Anulează clasamentul"
        variant="ghost"
        onPress={() => setScreen('home')}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 8,
  },
  user: {
    fontSize: 14,
    color: '#6b7280',
  },
  round: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginTop: 2,
  },
  progress: {
    fontSize: 13,
    color: '#6366f1',
    fontWeight: '600',
    marginTop: 2,
  },
  question: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginVertical: 12,
  },
  matchup: {
    marginBottom: 16,
  },
  vsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#e5e7eb',
  },
  vs: {
    fontSize: 14,
    fontWeight: '800',
    color: '#9ca3af',
    paddingHorizontal: 12,
  },
  historySection: {
    marginTop: 24,
    marginBottom: 16,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  historyIndex: {
    width: 32,
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '700',
  },
  historyText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
  },
  winnerText: {
    fontWeight: '700',
    color: '#16a34a',
  },
  loserText: {
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },
  empty: {
    color: '#9ca3af',
    fontStyle: 'italic',
    paddingVertical: 30,
    textAlign: 'center',
  },
  emptyText: {
    color: '#374151',
  },
});
