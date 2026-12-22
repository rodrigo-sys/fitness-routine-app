import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Routine } from "@/src/types";
import { getRoutines } from "@/src/utils/utils";
import AppButton from "@/src/components/app_button";
import { colors, radius, spacing, type } from "@/src/theme";

function RoutineCard({ routine, index }: { routine: Routine; index: number }) {
  const count = routine.exercises?.length ?? 0;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.navigate(`/routines/${index}`)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.cardTop}>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{routine.name}</Text>
          {routine.description ? <Text style={styles.cardDescription}>{routine.description}</Text> : null}
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.inkSoft} />
      </View>
      <Text style={styles.cardMeta}>
        {count} {count === 1 ? "exercise" : "exercises"}
      </Text>
    </Pressable>
  );
}

export default function Index() {
  const [routines, setRoutines] = useState<Routine[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        const data = await getRoutines();
        if (active) setRoutines(Array.isArray(data) ? data : []);
      })();
      return () => {
        active = false;
      };
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Your training</Text>
          <Text style={styles.title}>Routines</Text>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionLabel}>Routines</Text>
          <Text style={styles.sectionCount}>{routines.length}</Text>
        </View>

        {routines.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="barbell-outline" size={24} color={colors.accent} />
            </View>
            <Text style={styles.emptyTitle}>No routines yet</Text>
            <Text style={styles.emptyText}>Create your first routine to start tracking sets and reps.</Text>
          </View>
        ) : (
          <View style={styles.list}>
            {routines.map((r, i) => (
              <RoutineCard key={`${r.name}-${i}`} routine={r} index={i} />
            ))}
          </View>
        )}

        <AppButton
          text="New routine"
          icon="add"
          onPress={() => router.navigate("/routines/new")}
          style={styles.cta}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  eyebrow: { ...type.section, color: colors.accent },
  title: { ...type.title, maxWidth: 320 },

  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  sectionLabel: { ...type.section },
  sectionCount: { ...type.muted, fontVariant: ["tabular-nums"] },
  list: { gap: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cardPressed: { backgroundColor: colors.surfaceAlt },
  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  cardText: { flex: 1, gap: 4 },
  cardTitle: { fontSize: 18, lineHeight: 24, fontWeight: "700", color: colors.ink },
  cardDescription: { ...type.muted },
  cardMeta: {
    marginTop: spacing.md,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
    color: colors.accent,
  },
  empty: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "flex-start",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: colors.ink },
  emptyText: { ...type.muted, maxWidth: 260 },
  cta: { marginTop: spacing.xl },
});
