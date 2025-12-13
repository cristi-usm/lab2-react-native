import { View, Text } from "react-native";

export default function Header({ streak }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "700" }}>Habit Tracker</Text>
      <Text style={{ marginTop: 4 }}>Streak: {streak} days</Text>
    </View>
  );
}
