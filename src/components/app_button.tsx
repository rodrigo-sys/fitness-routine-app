import { Ionicons } from "@expo/vector-icons";
import { Pressable, PressableProps, StyleProp, StyleSheet, Text, TextStyle, ViewStyle } from "react-native";
import { colors, radius, spacing } from "@/src/theme";

const styles = StyleSheet.create({
  appButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 48,
  },
  pressed: {
    backgroundColor: colors.accentPressed,
  },
  disabled: {
    opacity: 0.45,
  },
  secondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.line,
  },
  secondaryPressed: {
    backgroundColor: colors.surfaceAlt,
  },
  ghost: {
    backgroundColor: "transparent",
    paddingHorizontal: spacing.md,
  },
  appText: {
    color: colors.white,
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryText: {
    color: colors.ink,
  },
});

type AppButtonProps = {
  text?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  variant?: "primary" | "secondary" | "ghost";
} & PressableProps;

function AppButton({ text, icon, style, textStyle, variant = "primary", disabled, ...props }: AppButtonProps) {
  const isSecondary = variant === "secondary";
  const isGhost = variant === "ghost";

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.appButton,
        isSecondary && styles.secondary,
        isGhost && styles.ghost,
        pressed && !disabled && (isSecondary || isGhost ? styles.secondaryPressed : styles.pressed),
        disabled && styles.disabled,
        style,
      ]}
      {...props}
    >
      {icon && <Ionicons color={isSecondary || isGhost ? colors.ink : colors.white} name={icon} size={20} />}
      {text ? <Text style={[styles.appText, (isSecondary || isGhost) && styles.secondaryText, textStyle]}>{text}</Text> : null}
    </Pressable>
  );
}

export default AppButton;
