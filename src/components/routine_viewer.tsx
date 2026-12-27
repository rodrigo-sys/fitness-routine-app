import { StyleSheet, Text, View } from "react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Routine } from "@/src/types";
import AppButton from "./app_button";
import { colors, radius, spacing, type } from "@/src/theme";

export function RoutineViewer(routine: Routine) {
  const router = useRouter();
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [countdownAutoStart, setCountdownAutoStart] = useState(false);
  const [progress, setProgress] = useState({ sets: 0, repetitions: 0 });

  const total = routine.exercises.length;
  const exercise = routine.exercises[exerciseIndex];
  const done = exerciseIndex >= total;

  function incrementRep() {
    if (!exercise || exercise.repetitions == null) return;

    if (progress.repetitions < exercise.repetitions - 1) {
      setProgress((p) => ({ ...p, repetitions: p.repetitions + 1 }));
      setCountdownAutoStart(true);
      return;
    }

    if (progress.sets < exercise.sets - 1) {
      setProgress((p) => ({ repetitions: 0, sets: p.sets + 1 }));
      setCountdownAutoStart(false);
      return;
    }

    setProgress({ sets: 0, repetitions: 0 });
    setCountdownAutoStart(false);
    setExerciseIndex((i) => i + 1);
  }

  function decrementRep() {
    if (!exercise || exercise.repetitions == null) return;
    if (progress.repetitions > 0) {
      setProgress((p) => ({ ...p, repetitions: p.repetitions - 1 }));
    }
  }

  function incrementSet() {
    if (!exercise) return;
    if (progress.sets < exercise.sets - 1) {
      setProgress({ repetitions: 0, sets: progress.sets + 1 });
      setCountdownAutoStart(false);
    } else {
      setProgress({ repetitions: 0, sets: 0 });
      setCountdownAutoStart(false);
      setExerciseIndex((i) => i + 1);
    }
  }

  if (total === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No exercises in this routine</Text>
        <Text style={styles.emptyText}>Add exercises to start a session.</Text>
      </View>
    );
  }

  if (done || !exercise) {
    return (
      <View style={styles.doneWrap}>
        <View style={styles.doneCard}>
          <View style={styles.doneIcon}>
            <Ionicons name="trophy-outline" size={56} color={colors.accent} />
          </View>
          <Text style={styles.doneTitle}>Workout complete</Text>
          <Text style={styles.doneText}>You finished every exercise in this routine.</Text>
          <AppButton text="Back to routines" onPress={() => router.replace("/")} style={styles.doneButton} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.top}>
        <Text style={styles.eyebrow}>Exercise {exerciseIndex + 1} of {total}</Text>
        <Text style={styles.name}>{exercise.name}</Text>
        {routine.description ? <Text style={styles.description}>{routine.description}</Text> : null}
      </View>

      <View style={styles.panel}>
        <View style={styles.statsRow}>
          <Stat label="Set" value={`${progress.sets + 1}/${exercise.sets}`} />
          <Stat
            label="Rep"
            value={exercise.repetitions != null ? `${Math.min(progress.repetitions + 1, exercise.repetitions)}/${exercise.repetitions}` : "Timed"}
          />
        </View>

        <View style={styles.main}>
          {exercise.duration != null ? (
            <CountDown
              key={`${exerciseIndex}-${progress.sets}-${progress.repetitions}`}
              duration={exercise.duration ?? 0}
              onFinish={incrementRep}
              autoStart={countdownAutoStart}
            />
          ) : (
            <>
              <Text style={styles.counterLabel}>Target reps</Text>
              <Text style={styles.counterValue}>{exercise.repetitions ?? 0}</Text>
              <View style={styles.counterControls}>
                <AppButton testID="decrease-rep" icon="remove-outline" accessibilityLabel="Decrease rep" variant="secondary" onPress={decrementRep} style={styles.iconButton} />
                <AppButton testID="increase-rep" icon="add" accessibilityLabel="Increase rep" variant="secondary" onPress={incrementRep} style={styles.iconButton} />
              </View>
            </>
          )}
        </View>
      </View>

      <AppButton testID="complete-set" text="Complete set" onPress={incrementSet} style={styles.primaryAction} />
      <Text style={styles.hint}>
        {exercise.duration != null ? "Timer advances reps automatically when it reaches zero." : "Use + / - to track reps, or complete the whole set."}
      </Text>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export function CountDown({
  duration,
  onFinish,
  autoStart,
}: {
  duration: number;
  onFinish?: (...args: any[]) => void;
  autoStart?: boolean;
}) {
  const [remaining, setRemaining] = useState(duration);
  const remainingRef = useRef(duration);
  const [running, setRunning] = useState(false);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const clear = useCallback(() => {
    if (interval.current !== null) clearInterval(interval.current);
    interval.current = null;
    setRunning(false);
  }, []);

  const start = useCallback(() => {
    if (interval.current !== null) return;
    setRunning(true);
    interval.current = setInterval(() => {
      const next = remainingRef.current - 1;
      remainingRef.current = next;
      setRemaining(Math.max(0, next));
      if (next <= 0) {
        clear();
        onFinishRef.current?.();
      }
    }, 1000);
  }, [clear]);

  function reset() {
    clear();
    remainingRef.current = duration;
    setRemaining(duration);
  }

  useEffect(() => {
    if (autoStart) start();
    return clear;
  }, [autoStart, start, clear]);

  return (
    <View style={styles.timerBlock}>
      <Text style={styles.counterLabel}>Seconds left</Text>
      <Text style={styles.timerValue}>{remaining}</Text>
      <View style={styles.counterControls}>
        <AppButton testID="timer-play" icon={running ? "pause" : "play"} variant="secondary" onPress={running ? clear : start} style={styles.iconButton} />
        <AppButton icon="refresh" variant="secondary" onPress={reset} style={styles.iconButton} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  top: { gap: spacing.sm, paddingTop: spacing.sm },
  eyebrow: { ...type.section, color: colors.accent },
  name: { fontSize: 34, lineHeight: 40, fontWeight: "700", color: colors.ink, letterSpacing: -0.5 },
  description: { ...type.muted },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.xl,
    gap: spacing.xl,
  },
  statsRow: { flexDirection: "row", gap: spacing.md },
  stat: {
    flex: 1,
    backgroundColor: colors.bg,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  statLabel: { ...type.section, marginBottom: 4 },
  statValue: { fontSize: 24, lineHeight: 30, fontWeight: "700", color: colors.ink, fontVariant: ["tabular-nums"] },
  main: { alignItems: "center", gap: spacing.md, paddingVertical: spacing.md },
  counterLabel: { ...type.section },
  counterValue: { fontSize: 64, lineHeight: 72, fontWeight: "700", color: colors.ink, fontVariant: ["tabular-nums"] },
  timerBlock: { alignItems: "center", gap: spacing.md },
  timerValue: { fontSize: 72, lineHeight: 80, fontWeight: "700", color: colors.accent, fontVariant: ["tabular-nums"] },
  counterControls: { flexDirection: "row", gap: spacing.md },
  iconButton: { minWidth: 64 },
  primaryAction: { marginTop: spacing.sm },
  hint: { ...type.muted, textAlign: "center", paddingHorizontal: spacing.lg },
  empty: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: colors.ink },
  emptyText: { ...type.muted },
  doneWrap: {
    minHeight: 420,
    justifyContent: "center",
  },
  doneCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.xxl,
    gap: spacing.sm,
    alignItems: "center",
  },
  doneIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  doneTitle: { ...type.title, textAlign: "center" },
  doneText: { ...type.muted, maxWidth: 280, textAlign: "center", marginBottom: spacing.md },
  doneButton: { alignSelf: "stretch" },
});

