import { View, Text, Image, StyleSheet } from 'react-native';
import imageMap from '../data/imageMap';

/**
 * RankingRow — a single row in the final ranking list.
 * Highlights the top 3 with medal-style colors.
 */
export default function RankingRow({ item, position }) {
  const medalStyle = position === 1
    ? styles.gold
    : position === 2
      ? styles.silver
      : position === 3
        ? styles.bronze
        : null;

  return (
    <View style={[styles.row, medalStyle]}>
      <View style={styles.positionWrap}>
        <Text style={styles.position}>{position}</Text>
      </View>
      <Image source={imageMap[item.image]} style={styles.thumb} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.name}>{item.name}</Text>
        {position <= 3 && (
          <Text style={styles.tag}>
            {position === 1 ? 'Câștigător' : position === 2 ? 'Locul 2' : 'Locul 3'}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 10,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  gold: {
    backgroundColor: '#fef9c3',
    borderColor: '#facc15',
  },
  silver: {
    backgroundColor: '#f1f5f9',
    borderColor: '#94a3b8',
  },
  bronze: {
    backgroundColor: '#fef3c7',
    borderColor: '#d97706',
  },
  positionWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1f2937',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  position: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: '#f3f4f6',
  },
  body: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  tag: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
});
