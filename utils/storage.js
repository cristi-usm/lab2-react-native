import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveResult = async (username, result) => {
  try {
    const data = await AsyncStorage.getItem("results");
    const parsed = data ? JSON.parse(data) : {};
    parsed[username] = result;
    await AsyncStorage.setItem("results", JSON.stringify(parsed));
  } catch (error) {
    console.log("Eroare la salvare:", error);
  }
};

export const getResults = async () => {
  try {
    const data = await AsyncStorage.getItem("results");
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.log("Eroare la citire:", error);
    return {};
  }
};
