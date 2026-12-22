import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RoutineForm } from "@/src/components/routine_form";
import { colors, spacing, type } from "@/src/theme";

export default function NewRoutineScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <KeyboardAvoidingView behavior="padding" style={styles.keyboardView}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.eyebrow}>Plan</Text>
            <Text style={styles.title}>Create a routine</Text>
            <Text style={styles.subtitle}>Add exercises, then give the routine a name you&apos;ll recognize.</Text>
          </View>
          <RoutineForm />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  keyboardView: { flex: 1 },
  container: { padding: spacing.xl, paddingBottom: spacing.xxl },
  header: { gap: spacing.sm, marginBottom: spacing.xl },
  eyebrow: { ...type.section, color: colors.accent },
  title: { ...type.title },
  subtitle: { ...type.muted, maxWidth: 320 },
});
