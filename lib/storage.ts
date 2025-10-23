import AsyncStorage from '@react-native-async-storage/async-storage';
export const get = async <T>(k: string, def: T): Promise<T> => {
  const v = await AsyncStorage.getItem(k);
  return v ? JSON.parse(v) as T : def;
};
export const set = (k: string, v: any) => AsyncStorage.setItem(k, JSON.stringify(v));
