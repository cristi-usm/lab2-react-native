import React, { useRef, useEffect } from 'react';
import { View, Text, FlatList, Pressable, Image, StyleSheet, ScrollView, Animated, Dimensions } from 'react-native';
import { useApp } from '../context/AppContext';
import languages from '../data/languages.json';

const COLORS = {
  bg: '#FAE5C0',
  brownDark: '#7B3F00',
  brownMid: '#5C3A1E',
  blue: '#2196F3',
  white: '#FFFFFF',
  rowLight: '#D2B48C',
  rowDark: '#8B6914',
};

const { width, height } = Dimensions.get('window');

function FloatingImage({ item, index }) {
  const anim = useRef(new Animated.Value(0)).current;
  const startX = useRef(Math.random() * width).current;
  const startY = useRef(Math.random() * (height * 0.45)).current;
  const size = 36 + Math.floor(Math.random() * 28);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 2000 + index * 300, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 2000 + index * 300, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] });

  return (
    <Animated.Image
      source={{ uri: item.image }}
      style={[styles.floatingImg, { width: size, height: size, left: startX, top: startY, transform: [{ translateY }] }]}
      resizeMode="contain"
    />
  );
}

export default function ResultsScreen({ winner, ranking, onRestart }) {
  const { username, allResults } = useApp();

  const otherLanguages = languages.filter(l => l.id !== winner.id);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tournament Finished!</Text>

      <View style={styles.floatingArea}>
        {otherLanguages.map((lang, i) => (
          <FloatingImage key={lang.id} item={lang} index={i} />
        ))}
        <Image source={{ uri: winner.image }} style={styles.winnerImg} resizeMode="contain" />
      </View>

      <Text style={styles.winnerName}>{winner.name}</Text>
      <Text style={styles.winnerDesc}>{winner.description}</Text>

      <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={onRestart}>
        <Text style={styles.buttonText}>RESTART</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Other Results:</Text>

      <FlatList
        data={allResults}
        keyExtractor={(item, i) => i.toString()}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <View style={[styles.row, index % 2 === 0 ? styles.rowLight : styles.rowDark]}>
            <Text style={styles.rowText}>{item.username} - {item.language}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No other results yet.</Text>}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.brownDark,
    marginBottom: 16,
    textAlign: 'center',
  },
  floatingArea: {
    width: '100%',
    height: 220,
    position: 'relative',
    marginBottom: 12,
  },
  floatingImg: {
    position: 'absolute',
    opacity: 0.85,
  },
  winnerImg: {
    width: 110,
    height: 110,
    alignSelf: 'center',
    marginTop: 50,
  },
  winnerName: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.brownMid,
    marginTop: 8,
  },
  winnerDesc: {
    fontSize: 15,
    color: COLORS.brownMid,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 22,
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.brownMid,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  row: {
    width: width - 40,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginBottom: 2,
  },
  rowLight: {
    backgroundColor: COLORS.rowLight,
  },
  rowDark: {
    backgroundColor: COLORS.rowDark,
  },
  rowText: {
    fontSize: 15,
    color: COLORS.white,
    fontWeight: '500',
  },
  emptyText: {
    color: COLORS.brownMid,
    fontStyle: 'italic',
    fontSize: 14,
  },
});
