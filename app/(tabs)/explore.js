import React, { useEffect, useState } from 'react';
import { View, ScrollView, TextInput, ActivityIndicator, StyleSheet, Pressable } from 'react-native';
import RecipeCard from '../../components/RecipeCard';
import { useRouter } from 'expo-router';

export default function Explore() {
  const router = useRouter();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchMeals = async (query = '') => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
      const data = await res.json();
      setMeals(data.meals ?? []);
    } catch (err) {
      console.error(err);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const handleSearch = (text) => {
    setSearch(text);
    fetchMeals(text);
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <TextInput
        style={styles.input}
        placeholder="Caută rețete după nume..."
        value={search}
        onChangeText={handleSearch}
      />

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView>
          {meals.map((meal) => (
            <Pressable
              key={meal.idMeal}
              style={styles.cardWrapper}
              onPress={() => router.push({ pathname: '/details', params: { recipe: JSON.stringify(meal) } })}
            >
              <RecipeCard item={meal} />
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    borderRadius: 6,
  },
  cardWrapper: {
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
});
