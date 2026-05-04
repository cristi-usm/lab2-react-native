import { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AppButton from '../components/AppButton';
import { useRanking } from '../context/RankingContext';
import imageMap from '../data/imageMap';

/**
 * HomeScreen
 *  - Asks the user to enter their name (lab requirement).
 *  - Lets them peek at the items they'll be voting on.
 *  - Shows a quick history summary if they (or others) have played before.
 *  - "Start" navigates to the voting screen.
 */
export default function HomeScreen() {
  const { items, setUserName, setScreen, history } = useRanking();
  const [name, setName] = useState('');
  const trimmed = name.trim();

  const start = () => {
    if (!trimmed) return;
    setUserName(trimmed);
    setScreen('voting');
  };

  const historyEntries = Object.entries(history);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Top Limbaje de Programare</Text>
      <Text style={styles.subtitle}>
        Votează între perechi de limbaje până rămâne un câștigător.
      </Text>

      <View style={styles.section}>
        <Text style={styles.label}>Numele tău</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="ex: Dana"
          style={styles.input}
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={start}
        />
        <AppButton title="Începe clasamentul" onPress={start} disabled={!trimmed} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Concurenți ({items.length})</Text>
        <View style={styles.grid}>
          {items.map(item => (
            <View key={item.id} style={styles.gridItem}>
              <Image source={imageMap[item.image]} style={styles.gridImage} />
              <Text style={styles.gridName} numberOfLines={1}>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {historyEntries.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Istoric voturi</Text>
          {historyEntries.map(([userName, entry]) => (
            <View key={userName} style={styles.historyRow}>
              <Text style={styles.historyUser}>{userName}</Text>
              <Text style={styles.historyWinner}>
                a votat pentru {entry.winner?.name}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    marginBottom: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: 76,
    alignItems: 'center',
    marginBottom: 12,
  },
  gridImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginBottom: 4,
    backgroundColor: '#f3f4f6',
  },
  gridName: {
    fontSize: 11,
    color: '#374151',
    textAlign: 'center',
  },
  historyRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  historyUser: {
    fontWeight: '600',
    color: '#111827',
    marginRight: 8,
  },
  historyWinner: {
    color: '#6b7280',
    flexShrink: 1,
  },
});
