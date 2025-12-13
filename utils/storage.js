import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveHabits(habits) {
  await AsyncStorage.setItem("HABITS", JSON.stringify(habits));
}

export async function loadHabits() {
  const data = await AsyncStorage.getItem("HABITS");
  return data ? JSON.parse(data) : null;
}

export async function saveDayData(dateKey, data) {
  await AsyncStorage.setItem(`DAY_${dateKey}`, JSON.stringify(data));
}

export async function loadDayData(dateKey) {
  const data = await AsyncStorage.getItem(`DAY_${dateKey}`);
  return data ? JSON.parse(data) : null;
}
