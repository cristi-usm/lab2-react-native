import { View, Text, Image, StyleSheet, FlatList, ScrollView } from 'react-native';
import AppButton from '../components/AppButton';
import RankingRow from '../components/RankingRow';
import imageMap from '../data/imageMap';
import { useRanking } from '../context/RankingContext';

/**
 * ResultsScreen — shown after the tournament ends.
 * Displays:
 *   - The champion big and proud (with the description from JSON).
 *   - The full final ranking 1..N (FlatList of RankingRow).
 *   - Buttons to restart or go home.
 */
export default function ResultsScreen() {
  const { userName, history, setScreen } = useRanking();
  const userResult = history[userName];

  if (!userResult) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Niciun rezultat de afișat.</Text>
        <AppButton title="Înapoi la început" onPress={() => setScreen('home')} />
      </View>
    );
  }

  const { winner, ranking } = userResult;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.user}>Rezultatele tale, {userName}</Text>

      <View style={styles.championCard}>
        <Text style={styles.championLabel}>CÂȘTIGĂTOR</Text>
        <Image source={imageMap[winner.image]} style={styles.championImage} />
        <Text style={styles.championName}>{winner.name}</Text>
        <Text style={styles.championDescription}>{winner.description}</Text>
      </View>

      <Text style={styles.sectionTitle}>Clasament Final</Text>
      <FlatList
        data={ranking}
        keyExtractor={item => `final-${item.id}`}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <RankingRow item={item} position={index + 1} />
        )}
      />

      <View style={styles.actions}>
        <AppButton
          title="Începe iarăși clasamentul"
          onPress={() => setScreen('voting')}
        />
        <AppButton
          title="Înapoi la început"
          variant="secondary"
          onPress={() => setScreen('home')}
        />
        <AppButton
          title="Vezi statistici toți utilizatorii"
          variant="ghost"
          onPress={() => setScreen('stats')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  user: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 12,
  },
  championCard: {
    alignItems: 'center',
    backgroundColor: '#fef9c3',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#facc15',
  },
  championLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#a16207',
    marginBottom: 8,
  },
  championImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  championName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  championDescription: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  actions: {
    marginTop: 20,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 16,
    marginBottom: 16,
  },
});
