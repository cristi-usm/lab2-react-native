import React from 'react';
import { View, ScrollView, Text, Image, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Details() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const recipe = params.recipe ? JSON.parse(params.recipe) : {};
  const isPersonal = params.isPersonal === 'true';

  const recipeName = recipe.strMeal || recipe.name;
  const recipeImage = recipe.strMealThumb || recipe.image;
  const recipeCategory = recipe.strCategory;
  const recipeInstructions = recipe.strInstructions || recipe.instructions;

  const apiIngredients = [];
  if (recipe.strMeal) {
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
        apiIngredients.push(`${measure} ${ingredient}`);
      }
    }
  }

  const personalIngredients = recipe.ingredients
    ? recipe.ingredients.split(',').map((ing) => ing.trim())
    : [];

  const ingredients = recipe.strMeal ? apiIngredients : personalIngredients;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: recipeImage }} style={styles.image} />

      <View style={styles.headerRow}>
        <Text style={styles.title}>{recipeName}</Text>
        {isPersonal && recipe.id && (
          <Pressable
            onPress={() => router.push({ pathname: '/edit', params: { id: recipe.id } })}
            style={styles.editButton}
          >
            <Ionicons name="create-outline" size={24} color="#ff7f50" />
          </Pressable>
        )}
      </View>

      {recipeCategory && (
        <Text style={styles.category}>Categorie: {recipeCategory}</Text>
      )}

      <Text style={styles.sectionTitle}>Ingrediente:</Text>
      {ingredients.map((item, index) => (
        <Text key={index} style={styles.text}>• {item}</Text>
      ))}

      <Text style={styles.sectionTitle}>Instrucțiuni:</Text>
      <Text style={styles.text}>{recipeInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 15,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    flex: 1,
  },
  editButton: {
    padding: 8,
    marginLeft: 8,
  },
  category: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    marginBottom: 3,
  },
});
