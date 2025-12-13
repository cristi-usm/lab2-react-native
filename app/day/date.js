import { useLocalSearchParams } from "expo-router";
import { View, Text, ScrollView } from "react-native";
import HabitRow from "../../components/HabitRow";
import { HABITS } from "../../constants/habits";
import { loadData, saveData } from "../../utils/storage";
import { useEffect, useState } from "react";

export default function DayPage() {
  const { date } = useLocalSearchParams();
  const [data, setData] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadData().then((d) => {
      setData(d);
      setLoaded(true);
    });
  }, []);

  function toggle(i) {
    const day = data[date] || { completed: Array(HABITS.length).fill(false) };
    const arr = [...day.completed];
    arr[i] = !arr[i];
    const updated = { ...data, [date]: { completed: arr } };
    setData(updated);
    saveData(updated);
  }

  if (!loaded) return <Text>Loading...</Text>;

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 10 }}>
        {new Date(date).toLocaleDateString()}
      </Text>

      {HABITS.map((h, i) => (
        <HabitRow
          key={i}
          name={h}
          checked={data[date]?.completed?.[i] || false}
          onToggle={() => toggle(i)}
        />
      ))}
    </ScrollView>
  );
}
