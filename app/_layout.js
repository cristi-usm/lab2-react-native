import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { initDB } from '../utils/db';

export default function RootLayout() {
  useEffect(() => {
    const setupDatabase = async () => {
      try {
        await initDB();
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    setupDatabase();
  }, []);

  return (
    <>
      <StatusBar style="dark" backgroundColor="#fff" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerTintColor: '#000',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="details"
          options={{ title: 'Detalii Rețetă' }}
        />
        <Stack.Screen
          name="add"
          options={{ title: 'Adaugă Rețetă' }}
        />
        <Stack.Screen
          name="edit"
          options={{ title: 'Editează Rețeta' }}
        />
      </Stack>
    </>
  );
}