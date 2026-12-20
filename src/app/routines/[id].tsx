import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { getRoutines } from "@/src/utils/utils";
import { Routine } from "@/src/types";
import { RoutineViewer } from "@/src/components/routine_viewer";
import { useEffect, useState } from "react";

export default function RoutineScreen() {
  const { id } = useLocalSearchParams();
  const [routine, setRoutine] = useState<Routine | null | undefined>(null)

  useEffect(() => {
    (async () => {
      const routines: Routine[] = await getRoutines();
      setRoutine(routines.find((_, i) => i == Number(id)))
    })();
  }, []);

  return (
    <View>
      {routine != null && <RoutineViewer {...routine} />}
    </View>
  );
}
