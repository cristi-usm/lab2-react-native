import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function RecipeCard({ item }) {
  if (!item) return null;

  const imageUri = item.strMealThumb || item.image || null;
  const title = item.strMeal || item.name || 'No title';
  const subtitle = item.strCategory || '';

  return (
    <View style={styles.card}>
      {imageUri && <Image source={{ uri: imageUri }} style={styles.img} />}
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text numberOfLines={2} style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: '700',
    fontSize: 16,
  },
  subtitle: {
    color: '#666',
    marginTop: 4,
    fontSize: 14,
  },
});
