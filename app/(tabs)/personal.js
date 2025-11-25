import  {  useState,useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, Alert } from 'react-native';
import { fetchAllRecipes, deleteRecipe } from '../../utils/db';
import RecipeCard from '../../components/RecipeCard';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Personal() {
  const router = useRouter();
  const [items, setItems] = useState([]);

  const loadRecipes = async () => {
    const recipes = await fetchAllRecipes();
    setItems(recipes);
  };

  useFocusEffect(
    useCallback(() => {
      loadRecipes();
    }, [])
  );

  const handleDelete = async (id) => {
    Alert.alert(
      'Șterge rețeta',
      'Ești sigur că vrei să ștergi această rețetă?',
      [
        { text: 'Anulează', style: 'cancel' },
        {
          text: 'Șterge',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteRecipe(id);
              Alert.alert('Succes', 'Rețeta a fost ștearsă');
              loadRecipes();
            } catch (err) {
              console.error(err);
              Alert.alert('Eroare', 'Nu s-a putut șterge rețeta');
            }
          },
        },
      ]
    );
  };

  const handleEdit = (id) => {
    router.push({ pathname: '/edit', params: { id } });
  };

  const handleView = (item) => {
    router.push({ pathname: '/details', params: { recipe: JSON.stringify(item), isPersonal: 'true' } });
  };

  return (
    <View style={st.container}>
      <View style={st.header}>
        <Text style={st.h}>Rețetele mele personale</Text>
        <Pressable
          style={st.addButton}
          onPress={() => router.push('/add')}
        >
          <Ionicons name="add-circle" size={32} color="#ff7f50" />
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={st.cardWrapper}>
            <Pressable
              style={st.cardContent}
              onPress={() => handleView(item)}
            >
              <RecipeCard item={item} />
            </Pressable>
            <View style={st.cardActions}>
              <Pressable
                style={st.actionButton}
                onPress={() => handleEdit(item.id)}
              >
                <Ionicons name="create-outline" size={20} color="#ff7f50" />
              </Pressable>
              <Pressable
                style={st.actionButton}
                onPress={() => handleDelete(item.id)}
              >
                <Ionicons name="trash-outline" size={20} color="#d9534f" />
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={st.emptyContainer}>
            <Ionicons name="restaurant-outline" size={64} color="#ccc" />
            <Text style={st.emptyText}>Nu ai rețete salvate încă.</Text>
            <Text style={st.emptySubtext}>Apasă pe + pentru a adăuga prima rețetă!</Text>
          </View>
        }
      />
    </View>
  );
}

const st = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    paddingTop: 16,
  },
  h: {
    fontSize: 20,
    fontWeight: '700',
  },
  addButton: {
    padding: 4,
  },
  cardWrapper: {
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardActions: {
    flexDirection: 'column',
    padding: 8,
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#f6f6f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
});
