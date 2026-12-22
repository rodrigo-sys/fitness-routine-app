export const colors = {
  bg: "#F7F9FC",
  surface: "#FFFFFF",
  surfaceAlt: "#EEF3F9",
  ink: "#1A2433",
  inkMuted: "#5A687A",
  inkSoft: "#728195",
  line: "#C8D8EE",
  accent: "#3A7BFF",
  accentSoft: "#EAF1FF",
  accentPressed: "#2C66D8",
  danger: "#E05A4F",
  dangerSoft: "#FBEAE8",
  white: "#FFFFFF",
} as const;

export const statusBarStyle = "dark" as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const type = {
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "700" as const,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  section: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700" as const,
    color: colors.inkMuted,
    letterSpacing: 0.8,
    textTransform: "uppercase" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "400" as const,
    color: colors.ink,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "600" as const,
    color: colors.ink,
  },
  muted: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
    color: colors.inkMuted,
  },
};
