import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Image, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { updateRecipe, fetchRecipeById } from '../utils/db';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function Edit() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const recipeId = params.id;

  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imageUri, setImageUri] = useState('');

  useEffect(() => {
    loadRecipe();
  }, []);

  const loadRecipe = async () => {
    try {
      const recipe = await fetchRecipeById(recipeId);
      if (recipe) {
        setName(recipe.name);
        setIngredients(recipe.ingredients || '');
        setInstructions(recipe.instructions || '');
        setImageUri(recipe.image || '');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Eroare', 'Nu s-a putut încărca rețeta');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 1,
    });

    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const handleSubmit = async () => {
    if (!name || name.trim() === '') {
      Alert.alert('Eroare', 'Numele rețetei este obligatoriu');
      return;
    }

    if (name.trim().length < 3) {
      Alert.alert('Eroare', 'Numele rețetei trebuie să aibă cel puțin 3 caractere');
      return;
    }

    if (!ingredients || ingredients.trim() === '') {
      Alert.alert('Eroare', 'Ingredientele sunt obligatorii');
      return;
    }

    if (!instructions || instructions.trim() === '') {
      Alert.alert('Eroare', 'Instrucțiunile sunt obligatorii');
      return;
    }

    if (instructions.trim().length < 10) {
      Alert.alert('Eroare', 'Instrucțiunile trebuie să aibă cel puțin 10 caractere');
      return;
    }

    if (!imageUri || imageUri.trim() === '') {
      Alert.alert('Eroare', 'Te rugăm să adaugi o imagine pentru rețetă');
      return;
    }

    try {
      await updateRecipe({
        id: recipeId,
        name: name.trim(),
        ingredients: ingredients.trim(),
        instructions: instructions.trim(),
        image: imageUri
      });
      Alert.alert('Succes', 'Rețeta a fost actualizată', [
        {
          text: 'OK',
          onPress: () => router.push('/(tabs)/personal')
        }
      ]);
    } catch (err) {
      console.error(err);
      Alert.alert('Eroare', 'Nu s-a putut actualiza rețeta');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#ff7f50" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nume rețetă *"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Ingrediente (separate prin virgulă) *"
        value={ingredients}
        onChangeText={setIngredients}
        multiline
        textAlignVertical="top"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Instrucțiuni *"
        value={instructions}
        onChangeText={setInstructions}
        multiline
        textAlignVertical="top"
      />
      <Button title="Alege imagine din galerie" onPress={pickImage} color="#ff7f50" />
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.image} /> : null}
      <View style={{ marginTop: 16 }}>
        <Button title="Actualizează rețeta" onPress={handleSubmit} color="#ff7f50" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginVertical: 10,
  },
});
