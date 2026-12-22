import { Pressable, StyleSheet, Text, TextInput, TextInputInstance, View } from "react-native";
import { Exercise, Routine, RoutineDetails } from "../types";
import React, { useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AppButton from "./app_button";
import { colors, radius, spacing, type } from "@/src/theme";

function parsePositive(value: string, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function parseOptionalPositive(value: string) {
  if (!value.trim()) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function ExerciseForm({ onAdd }: { onAdd: (exercise: Exercise) => void }) {
  const [name, setName] = useState("");
  const [sets, setSets] = useState("");
  const [repetitions, setRepetitions] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");
  const setsRef = useRef<TextInputInstance>(null);
  const repsRef = useRef<TextInputInstance>(null);
  const durationRef = useRef<TextInputInstance>(null);

  function submit() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Exercise name is required.");
      return;
    }
    onAdd({
      name: trimmed,
      sets: parsePositive(sets, 1),
      repetitions: parsePositive(repetitions, 1),
      duration: parseOptionalPositive(duration),
    });
    setName("");
    setSets("");
    setRepetitions("");
    setDuration("");
    setError("");
  }

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Add exercise</Text>
      <Field label="Name" required>
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.inkSoft}
          placeholder="e.g. Push-ups"
          value={name}
          onChangeText={(v) => {
            setName(v);
            if (error) setError("");
          }}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setsRef.current?.focus()}
        />
      </Field>
      <View style={styles.row}>
        <Field label="Sets" style={styles.half}>
          <TextInput
            ref={setsRef}
            style={styles.input}
            placeholderTextColor={colors.inkSoft}
            placeholder="1"
            value={sets}
            onChangeText={setSets}
            keyboardType="number-pad"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => repsRef.current?.focus()}
          />
        </Field>
        <Field label="Reps" style={styles.half}>
          <TextInput
            ref={repsRef}
            style={styles.input}
            placeholderTextColor={colors.inkSoft}
            placeholder="10"
            value={repetitions}
            onChangeText={setRepetitions}
            keyboardType="number-pad"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => durationRef.current?.focus()}
          />
        </Field>
      </View>
      <Field label="Duration (seconds)" hint="Optional. Use for timed exercises like planks.">
        <TextInput
          ref={durationRef}
          style={styles.input}
          placeholderTextColor={colors.inkSoft}
          placeholder="30"
          value={duration}
          onChangeText={setDuration}
          keyboardType="number-pad"
          returnKeyType="done"
          onSubmitEditing={submit}
        />
      </Field>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <AppButton text="Add exercise" icon="add" variant="secondary" onPress={submit} />
    </View>
  );
}

function Field({
  label,
  required,
  hint,
  style,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  style?: any;
  children: React.ReactNode;
}) {
  return (
    <View style={[styles.field, style]}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.required}> *</Text> : null}
      </Text>
      {children}
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

export function RoutineForm() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stage, setStage] = useState<"exercises" | "details">("exercises");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const descriptionRef = useRef<TextInputInstance>(null);

  function addExercise(exercise: Exercise) {
    setExercises((exs) => [...exs, exercise]);
  }

  function removeExercise(index: number) {
    setExercises((exs) => exs.filter((_, i) => i !== index));
  }

  function goToDetails() {
    if (exercises.length === 0) {
      setError("Add at least one exercise before continuing.");
      return;
    }
    setError("");
    setStage("details");
  }

  async function saveRoutine() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Routine name is required.");
      return;
    }
    if (exercises.length === 0) {
      setError("Add at least one exercise.");
      return;
    }

    const details: RoutineDetails = { name: trimmed, description: description.trim() || undefined };
    const routine: Routine = { ...details, exercises };
    setSaving(true);
    try {
      const raw = (await AsyncStorage.getItem("routines")) || "[]";
      const existing = JSON.parse(raw);
      const list = Array.isArray(existing) ? existing : [];
      await AsyncStorage.setItem("routines", JSON.stringify([...list, routine]));
      router.replace("/");
    } catch {
      setError("Could not save the routine. Please try again.");
      setSaving(false);
    }
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.summary}>
        <View style={styles.summaryTop}>
          <Text style={styles.sectionLabel}>Exercises</Text>
          <Text style={styles.count}>{exercises.length}</Text>
        </View>
        {exercises.length === 0 ? (
          <Text style={styles.summaryEmpty}>No exercises yet. Add the first one below.</Text>
        ) : (
          <View style={styles.exerciseList}>
            {exercises.map((ex, i) => (
              <View key={`${ex.name}-${i}`} style={styles.exerciseRow}>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{ex.name}</Text>
                  <Text style={styles.exerciseMeta}>
                    {ex.sets} {ex.sets === 1 ? "set" : "sets"}
                    {ex.repetitions != null ? ` · ${ex.repetitions} reps` : ""}
                    {ex.duration != null ? ` · ${ex.duration}s` : ""}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${ex.name}`}
                  onPress={() => removeExercise(i)}
                  hitSlop={8}
                  style={({ pressed }) => [styles.removeButton, pressed && styles.removeButtonPressed]}
                >
                  <Ionicons name="close" size={18} color={colors.inkMuted} />
                </Pressable>
              </View>
            ))}
          </View>
        )}
      </View>

      {stage === "exercises" ? (
        <>
          <ExerciseForm onAdd={addExercise} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <AppButton text="Continue" onPress={goToDetails} style={styles.primaryAction} />
        </>
      ) : (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Routine details</Text>
          <Field label="Routine name" required>
            <TextInput
              style={styles.input}
              placeholderTextColor={colors.inkSoft}
              placeholder="e.g. Morning strength"
              value={name}
              onChangeText={(v) => {
                setName(v);
                if (error) setError("");
              }}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => descriptionRef.current?.focus()}
            />
          </Field>
          <Field label="Description">
            <TextInput
              ref={descriptionRef}
              style={[styles.input, styles.inputMultiline]}
              placeholderTextColor={colors.inkSoft}
              placeholder="What is this routine for?"
              value={description}
              onChangeText={setDescription}
              multiline
            />
          </Field>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <View style={styles.actions}>
            <AppButton text="Back" variant="secondary" onPress={() => setStage("exercises")} style={styles.actionBtn} />
            <AppButton text={saving ? "Saving..." : "Save routine"} onPress={saveRoutine} disabled={saving} style={styles.actionBtn} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.lg },
  summary: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.md,
  },
  summaryTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionLabel: { ...type.section },
  count: { ...type.muted, fontVariant: ["tabular-nums"] },
  summaryEmpty: { ...type.muted },
  exerciseList: { gap: spacing.sm },
  exerciseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  exerciseInfo: { flex: 1, gap: 2 },
  exerciseName: { fontSize: 16, fontWeight: "600", color: colors.ink },
  exerciseMeta: { fontSize: 13, lineHeight: 18, color: colors.inkMuted },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bg,
  },
  removeButtonPressed: { backgroundColor: colors.surfaceAlt },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.lg,
    gap: spacing.md,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", color: colors.ink, marginBottom: spacing.xs },
  field: { gap: 6 },
  label: { ...type.label },
  required: { color: colors.danger },
  hint: { fontSize: 13, lineHeight: 18, color: colors.inkMuted },
  input: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.ink,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.sm,
  },
  inputMultiline: { minHeight: 96, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: spacing.md },
  half: { flex: 1 },
  error: { color: colors.danger, fontSize: 14, lineHeight: 20 },
  primaryAction: { marginTop: spacing.sm },
  actions: { flexDirection: "row", gap: spacing.md, marginTop: spacing.sm },
  actionBtn: { flex: 1 },
});
