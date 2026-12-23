/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  background: "#27282a",
  surface: "#353639",
  accent: "#9185F9",
  textPrimary: "#FFFFFF",
  textSecondary: "#B0B3BC",
  textAccent: "#27282A",
  border: "#45464A",
  error: "#FF4D4F",
  success: "#52C41A",
} as const;

export const ActivityColors = {
  walking: "#4CAF79",
  running: "#E99A45",
  cycling: "#5598D5",
  swimming: "#40B8B0",
  other: "#999999",
};

export const GoalColors = {
  steps: {
    accent: "#4CAF79",
    text: "#E5F4EB",
    background: "#30463A",
  },
  activeTime: {
    accent: "#70A9DD",
    text: "#E8F2FA",
    background: "#344653",
  },
  calories: {
    accent: "#E99A45",
    text: "#FAEBDD",
    background: "#514033",
  },
  workouts: {
    accent: "#B58A68",
    text: "#F1E7DE",
    background: "#49403A",
  },
};

export type ThemeColor = keyof typeof Colors;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 40,
} as const;

export const FontSize = {
  body: 12,
  subTitle: 24,
  title: 32,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
