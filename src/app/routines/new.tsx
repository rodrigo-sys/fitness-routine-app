import { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { KeyboardActionBar, RoutineForm, RoutineFormHandle, RoutineFormStage } from "@/src/components/routine_form";
import { colors, spacing, type } from "@/src/theme";

export default function NewRoutineScreen() {
  const formRef = useRef<RoutineFormHandle>(null);
  const [stage, setStage] = useState<RoutineFormStage>("exercises");

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <KeyboardAwareScrollView
        bottomOffset={80}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Plan</Text>
          <Text style={styles.title}>Create a routine</Text>
          <Text style={styles.subtitle}>Add exercises, then give the routine a name you&apos;ll recognize.</Text>
        </View>
        <RoutineForm ref={formRef} onStageChange={setStage} />
      </KeyboardAwareScrollView>
      <KeyboardActionBar
        enabled={stage === "exercises"}
        onAdd={() => formRef.current?.add()}
        onContinue={() => formRef.current?.continue()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.xl, paddingBottom: spacing.xxl },
  header: { gap: spacing.sm, marginBottom: spacing.xl },
  eyebrow: { ...type.section, color: colors.accent },
  title: { ...type.title },
  subtitle: { ...type.muted, maxWidth: 320 },
});
