/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "var(--c-line, hsl(var(--border, 217 33% 17%)))",
        input: "var(--c-line, hsl(var(--input, 217 33% 17%)))",
        ring: "var(--c-primary, hsl(var(--ring, 263 70% 50%)))",
        background: "var(--c-bg, hsl(var(--background, 222 47% 4%)))",
        foreground: "var(--c-ink, hsl(var(--foreground, 210 40% 98%)))",
        card: { DEFAULT: "var(--c-surface, hsl(var(--card, 222 47% 6%)))", foreground: "var(--c-ink, hsl(var(--card-foreground, 210 40% 98%)))" },
        muted: { DEFAULT: "var(--c-surface, hsl(var(--muted, 217 33% 17%)))", foreground: "var(--c-ink-muted, hsl(var(--muted-foreground, 215 20% 65%)))" },
        ink: "var(--c-ink)",
        "ink-muted": "var(--c-ink-muted)",
        bg: "var(--c-bg)",
        surface: "var(--c-surface)",
        primary: "var(--c-primary)",
        accent: "var(--c-accent)",
        line: "var(--c-line)",
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
