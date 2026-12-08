import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getStorageData<T>(key: string): Promise<T | null> {
  try {
    const data = await AsyncStorage.getItem(key);

    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Error fetching storage data for key "${key}":`, error);
    return null;
  }
}

export async function setStorageData<T>(key: string, data: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error setting storage data for key "${key}":`, error);
  }
}

export async function removeStorageData(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing storage data for key "${key}":`, error);
  }
}
