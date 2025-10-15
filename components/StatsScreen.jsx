import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Button } from "react-native";
import { getResults } from "../utils/storage";

const StatsScreen = ({ onBack }) => {
  const [results, setResults] = useState({});

  useEffect(() => {
    (async () => {
      const res = await getResults();
      setResults(res);
    })();
  }, []);

  const data = Object.keys(results).map((user) => ({
    user,
    choice: results[user].name,
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Istoric utilizatori</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.user}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.choice}>{item.choice}</Text>
          </View>
        )}
      />
      <Button title="Înapoi" onPress={onBack} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#000" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  user: { fontWeight: "bold", color: "#000" },
  choice: { color: "#555" },
});

export default StatsScreen;
