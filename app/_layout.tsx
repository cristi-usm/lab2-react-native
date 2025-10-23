import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppProvider } from "../context/AppContext";

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#fff" },
          headerTitleStyle: { fontWeight: "700" },
          headerTintColor: "#111",
        }}
      >
        <Stack.Screen name="index" options={{ title: "Top bucate tradiționale" }} />
        <Stack.Screen name="vote" options={{ title: "Votează" }} />
        <Stack.Screen name="results" options={{ title: "Rezultate" }} />
        <Stack.Screen name="stats" options={{ title: "Statistici" }} />
      </Stack>
    </AppProvider>
  );
}
