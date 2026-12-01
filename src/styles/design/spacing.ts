// src/styles/design/spacing.ts

export const spacing = {
  xs: "0.5rem",
  sm: "1rem",
  md: "clamp(1rem, 2vw, 2rem)",
  lg: "clamp(1.25rem, 3vw, 3rem)",
  xl: "clamp(1.5rem, 5vw, 5rem)",

  section: "clamp(3.5rem, 8vw, 8rem)",
  sectionLarge: "clamp(4rem, 10vw, 10rem)",

  card: "clamp(1.25rem, 3vw, 3rem)",
  cardLarge: "clamp(1.5rem, 5vw, 5rem)",

  gap: "clamp(1.25rem, 3vw, 3rem)",
  gapLarge: "clamp(1.75rem, 6vw, 6rem)",
} as const;