import AsyncStorage from "@react-native-async-storage/async-storage";
import { mockRoutines } from "@/src/data/mock_routines";
import { Routine } from "@/src/types";

export async function getRoutines(): Promise<Routine[]> {
  const routines = await AsyncStorage.getItem('routines');
  (globalThis as any).routines = routines;

  let stored: Routine[] = [];
  if (routines) {
    try {
      const parsed = JSON.parse(routines);
      if (Array.isArray(parsed)) stored = parsed;
    } catch (error) {
      console.error("Failed to parse routines JSON:", error);
    }
  }

  return __DEV__ ? [...stored, ...mockRoutines] : stored;
}
