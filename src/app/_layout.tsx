import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { colors, statusBarStyle } from "@/src/theme";

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <StatusBar style={statusBarStyle} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          headerTitleStyle: { fontWeight: "700", color: colors.ink },
          headerBackTitle: "Back",
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Routines" }} />
        <Stack.Screen name="routines/new" options={{ title: "New routine" }} />
        <Stack.Screen name="routines/[id]" options={{ title: "Routine" }} />
      </Stack>
    </KeyboardProvider>
  );
}
