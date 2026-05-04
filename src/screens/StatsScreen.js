import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import imageMap from '../data/imageMap';
import { useRanking } from '../context/RankingContext';

/**
 * StatsScreen — "Panoul de Statistici" from the lab spec.
 * Shows the selection history of every user who voted.
 */
export default function StatsScreen() {
  const { history, setScreen } = useRanking();
  const entries = Object.entries(history);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistici utilizatori</Text>
      <Text style={styles.subtitle}>
        {entries.length} utilizator{entries.length === 1 ? '' : 'i'} {entries.length === 1 ? 'a' : 'au'} votat
      </Text>

      {entries.length === 0 ? (
        <Text style={styles.empty}>Niciun utilizator nu a votat încă.</Text>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={([userName]) => userName}
          renderItem={({ item: [userName, entry] }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.userName}>{userName}</Text>
                <Text style={styles.date}>
                  {new Date(entry.date).toLocaleDateString('ro-RO')}
                </Text>
              </View>
              <View style={styles.podium}>
                {entry.podium.map((it, idx) => (
                  <View key={it.id} style={styles.podiumItem}>
                    <Text style={styles.podiumPos}>{idx + 1}</Text>
                    <Image source={imageMap[it.image]} style={styles.podiumImage} />
                    <Text style={styles.podiumName} numberOfLines={1}>{it.name}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.matches}>
                {entry.matches.length} meciuri jucate
              </Text>
            </View>
          )}
          contentContainerStyle={styles.list}
        />
      )}

      <View style={styles.footer}>
        <AppButton
          title="Înapoi la început"
          variant="secondary"
          onPress={() => setScreen('home')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  date: {
    fontSize: 12,
    color: '#9ca3af',
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  podiumItem: {
    alignItems: 'center',
    flex: 1,
  },
  podiumPos: {
    fontSize: 14,
    fontWeight: '800',
    color: '#6366f1',
    marginBottom: 4,
  },
  podiumImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    marginBottom: 4,
  },
  podiumName: {
    fontSize: 12,
    color: '#374151',
    textAlign: 'center',
  },
  matches: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 6,
  },
  empty: {
    textAlign: 'center',
    color: '#9ca3af',
    fontStyle: 'italic',
    marginTop: 40,
  },
  footer: {
    marginTop: 'auto',
  },
});
