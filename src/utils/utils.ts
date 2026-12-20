import AsyncStorage from "@react-native-async-storage/async-storage";
import { mockRoutines } from "@/src/data/mock_routines";

export async function getRoutines() {
  const routines = await AsyncStorage.getItem('routines');
  (globalThis as any).routines = routines;

  if (!routines) return __DEV__ ? mockRoutines : [];

  try {
    const parsed = JSON.parse(routines);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return __DEV__ ? mockRoutines : [];
  } catch (error) {
    console.error("Failed to parse routines JSON:", error);
    return __DEV__ ? mockRoutines : [];
  }
}
