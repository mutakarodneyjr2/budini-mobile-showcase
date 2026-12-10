/** Budini's shared visual tokens. Never modify the original school crest asset. */
export const colors = {
  // Legacy tokens remain unchanged until the corresponding screens are migrated.
  primary: "#193B73",
  primarySoft: "#EAF4FC",
  success: "#087F5B",
  successSoft: "#E7F5EF",
  background: "#F6F8FC",
  surface: "#FFFFFF",
  text: "#162238",
  muted: "#59677D",
  border: "#D6DFEA",
  error: "#B42336",
  errorSoft: "#FFF0F2",
  warning: "#8A5200",
  // Approved entry journey: white surfaces, deep navy and school-green actions.
  ink: "#082342",
  actionGreen: "#008654",
  actionGreenSoft: "#E5F6EE",
  skySoft: "#E8F5FD",
  neutralSoft: "#F1F4F8",
  divider: "#E2E8F0",
  mutedInk: "#62738D",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  xxl: 40,
} as const;
