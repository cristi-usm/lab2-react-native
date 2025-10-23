import React, { useContext, useState, useEffect } from 'react';
import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { RankingContext } from '../context/RankingContext';

const VotingScreen = ({ onFinish }) => {
  const { currentPair, vote, ranking } = useContext(RankingContext);
  const [dummyState, setDummyState] = useState(0); // folosit doar pentru forțarea rerender-ului

  useEffect(() => {
    // dacă nu mai există perechi și avem clasament final, trecem la ecranul final
    if ((!currentPair || currentPair.length === 0) && ranking.length > 0) {
      onFinish();
    }
  }, [currentPair, ranking]);

  const handleVote = (item) => {
    vote(item); // trimitem votul în context
    setDummyState(prev => prev + 1); // forțăm rerender fără progres
  };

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

  if (!currentPair || currentPair.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Se calculează rezultatele...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {currentPair.map((item, index) => (
        <Pressable
          key={item.id + '_' + index}
          style={[styles.option, index === 1 ? { marginTop: 30 } : {}]}
          onPress={() => handleVote(item)}
        >
          <Image source={getImageSource(item.id)} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
        </Pressable>
      ))}
    </View>
  );
};

export default VotingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  option: { alignItems: 'center' },
  image: { width: 280, height: 180, borderRadius: 12, resizeMode: 'cover' },
  name: { marginTop: 10, fontSize: 18, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: 'bold' },
});
