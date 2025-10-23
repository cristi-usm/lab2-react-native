import React, { useContext } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { RankingContext } from '../context/RankingContext';

const RankingScreen = ({ onRestart, onStats }) => {
  const { ranking } = useContext(RankingContext);

  if (!ranking || ranking.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Nu există clasament momentan.</Text>
        <Pressable style={styles.button} onPress={onRestart}>
          <Text style={styles.buttonText}>Start</Text>
        </Pressable>
      </View>
    );
  }

  const getImageSource = (id) => {
    switch (id) {
      case '1': return require('../assets/landscape1.jpg');
      case '2': return require('../assets/landscape2.jpg');
      case '3': return require('../assets/landscape3.jpg');
      case '4': return require('../assets/landscape4.jpg');
      case '5': return require('../assets/landscape5.jpg');
      case '6': return require('../assets/landscape6.jpg');
      default: return require('../assets/landscape1.jpg');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Clasament Final</Text>

      <FlatList
        data={ranking}
        keyExtractor={(item, index) => item.id + '_' + index}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.rank}>{index + 1}.</Text>
            <Image source={getImageSource(item.id)} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      <Pressable style={styles.button} onPress={onRestart}>
        <Text style={styles.buttonText}>Start din nou</Text>
      </Pressable>

      <Pressable style={[styles.button, { backgroundColor: '#007bff' }]} onPress={onStats}>
        <Text style={styles.buttonText}>Vezi Statistici</Text>
      </Pressable>
    </View>
  );
};

export default RankingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  item: { flexDirection: 'row', marginBottom: 15, alignItems: 'center' },
  rank: { fontSize: 22, width: 30 },
  image: { width: 70, height: 70, borderRadius: 8, marginRight: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  desc: { fontSize: 14, color: '#555' },
  button: { backgroundColor: '#28a745', padding: 15, borderRadius: 8, marginTop: 15 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18 },
});
