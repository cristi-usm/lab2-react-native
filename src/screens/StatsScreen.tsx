import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { UserContext } from '../context/UserContext';

type StatsScreenProps = {
  onBack: () => void;
};

export const StatsScreen = ({ onBack }: StatsScreenProps) => {
  const userCtx = useContext(UserContext);
  const stats = userCtx?.stats || {};

  const statsArray = Object.keys(stats).map(key => ({
    username: key,
    favorite: stats[key]
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistici Utilizatori</Text>

      {statsArray.length === 0 ? (
        <Text style={styles.emptyText}>Nu există selecții momentan.</Text>
      ) : (
        <FlatList
          data={statsArray}
          keyExtractor={(item) => item.username}
          renderItem={({ item }) => (
            <View style={styles.statCard}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.favorite}>Favorit: {item.favorite}</Text>
            </View>
          )}
          style={styles.list}
        />
      )}

      <Pressable style={styles.button} onPress={onBack}>
        <Text style={styles.buttonText}>Înapoi la meniu</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  emptyText: { textAlign: 'center' },
  list: { flex: 1 },
  statCard: { padding: 10, borderWidth: 1, marginBottom: 10 },
  username: { fontWeight: 'bold' },
  favorite: { fontSize: 14 },
  button: { backgroundColor: 'blue', padding: 10, marginTop: 10 },
  buttonText: { color: 'white', textAlign: 'center' }
});
