import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, Image, Pressable } from 'react-native';
import { RankingContext } from '../context/RankingContext';

const StatsScreen = ({ onBack }) => { // primim onBack ca prop
  const { stats } = useContext(RankingContext);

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

  if (stats.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Nu există statistici încă.</Text>
        <Pressable style={styles.button} onPress={onBack}>
          <Text style={styles.buttonText}>Înapoi la Clasament</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Statistici Utilizatori</Text>
      <FlatList
        data={stats}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.userStat}>
            <Text style={styles.userName}>{item.name}:</Text>
            {item.finalRanking.map((obj, idx) => (
              <View key={obj.id} style={styles.rankItem}>
                <Text style={styles.rank}>{idx + 1}.</Text>
                <Image source={getImageSource(obj.id)} style={styles.image} />
                <Text style={styles.objName}>{obj.name}</Text>
              </View>
            ))}
          </View>
        )}
      />

      <Pressable style={styles.button} onPress={onBack}>
        <Text style={styles.buttonText}>Înapoi la Clasament</Text>
      </Pressable>
    </View>
  );
};

export default StatsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  userStat: { marginBottom: 20 },
  userName: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  rankItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  rank: { width: 30, fontSize: 16 },
  image: { width: 40, height: 40, borderRadius: 6, marginRight: 10 },
  objName: { fontSize: 16 },
  button: { backgroundColor: '#28a745', padding: 15, borderRadius: 8, marginTop: 20 },
  buttonText: { color: '#fff', textAlign: 'center', fontSize: 18 },
});
