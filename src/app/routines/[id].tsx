import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { getRoutines } from "@/src/utils/utils";
import { Routine } from "@/src/types";
import { RoutineViewer } from "@/src/components/routine_viewer";
import { colors, spacing, type } from "@/src/theme";

export default function RoutineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    (async () => {
      const routines: Routine[] = await getRoutines();
      const found = routines.find((_, i) => i === Number(id)) ?? null;
      setRoutine(found);
      setMissing(!found);
    })();
  }, [id]);

  useEffect(() => {
    if (routine?.name) navigation.setOptions({ title: routine.name });
  }, [routine?.name, navigation]);

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {routine ? (
          <RoutineViewer {...routine} />
        ) : missing ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Routine not found</Text>
            <Text style={styles.emptyText}>This routine may have been removed.</Text>
          </View>
        ) : (
          <Text style={styles.loading}>Loading routine...</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.xl, paddingBottom: spacing.xxl },
  empty: { paddingTop: spacing.xxl, gap: spacing.sm },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: colors.ink },
  emptyText: { ...type.muted },
  loading: { ...type.muted, paddingTop: spacing.xxl },
});
