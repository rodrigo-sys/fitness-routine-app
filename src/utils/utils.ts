import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getRoutines() {
  const routines = await AsyncStorage.getItem('routines');
  (globalThis as any).routines = routines;

  if (!routines) return [];

  try {
    return JSON.parse(routines);
  } catch (error) {
    console.error("Failed to parse routines JSON:", error);
    return [];
  }
}
