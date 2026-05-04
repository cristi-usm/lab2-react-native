import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import imageMap from '../data/imageMap';

/**
 * ItemCard — large pressable card showing an item's image and name.
 * Used in VotingScreen for the head-to-head matchup.
 */
export default function ItemCard({ item, onPress, disabled }) {
  return (
    <Pressable
      onPress={() => onPress?.(item)}
      disabled={disabled}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
        disabled && styles.cardDisabled,
      ]}
    >
      <Image source={imageMap[item.image]} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.tap}>Apasă pentru a vota</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 280,  // change from flex: 1
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardPressed: {
    transform: [{ scale: 0.98 }],
    borderColor: '#6366f1',
  },
  cardDisabled: {
    opacity: 0.5,
  },
  image: {
    maxHeight: 230, 
    width: '100%',
    aspectRatio: 1.6,
    backgroundColor: '#f3f4f6',
  },
  body: {
    padding: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  tap: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 4,
  },
});
