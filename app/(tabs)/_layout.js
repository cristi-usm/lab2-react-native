import { Tabs } from "expo-router";
import { useNotificationsSetup } from "../notifications-setup";

export default function TabsLayout() {
  useNotificationsSetup();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#ff8a00",
        tabBarStyle: {
          backgroundColor: "#fff7ec",
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 10,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="week" options={{ title: "Week" }} />
      <Tabs.Screen name="month" options={{ title: "Month" }} />
      <Tabs.Screen name="manage" options={{ title: "Manage" }} />
      <Tabs.Screen name="stats" options={{ title: "Stats" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
