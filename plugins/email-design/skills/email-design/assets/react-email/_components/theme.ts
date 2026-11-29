// Email clients need literal values: hex colors and px sizes, no CSS variables.

export const brand = {
  name: "Lumen",
  url: "https://lumen.example",
  supportEmail: "help@lumen.example",
  // Absolute https URL of a PNG at 2x the display size. Leave empty to show the text mark.
  logoUrl: "",
  logoWidth: 28,
  logoHeight: 28,
} as const;

export type Frame = "card" | "letter" | "band";

// Chosen once for all templates. Templates can override it only for previews.
export const frame: Frame = "card";

export const color = {
  page: "#f4f4f5",
  card: "#ffffff",
  tile: "#f8f8f9",
  border: "#e4e4e7",
  line: "#ececef",
  text: "#18181b",
  body: "#3f3f46",
  muted: "#6b6b76",
  primary: "#18181b",
  onPrimary: "#ffffff",
  link: "#1d4ed8",
  ok: "#15803d",
  warn: "#b45309",
  danger: "#b91c1c",
} as const;

// Applied with !important in clients that support prefers-color-scheme.
export const dark = {
  page: "#0c0f16",
  card: "#151922",
  tile: "#1b202b",
  line: "#2a303c",
  text: "#e6e8ee",
  body: "#c4c8d2",
  muted: "#9aa1b0",
  primary: "#e6e8ee",
  onPrimary: "#151922",
  link: "#8fb3ff",
} as const;

export const radius = { card: 12, tile: 8, button: 8 } as const;

export const font = {
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  mono: "SFMono-Regular, Menlo, Consolas, 'Courier New', monospace",
} as const;

export const width = 600;

export type Locale = "pl" | "en";

export type Tone = "neutral" | "ok" | "warn" | "danger";

export const toneColor: Record<Tone, string> = {
  neutral: color.muted,
  ok: color.ok,
  warn: color.warn,
  danger: color.danger,
};
