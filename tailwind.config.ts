import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#EDEEE7",
        "paper-shade": "#E2E4D9",
        ink: "#14181B",
        "ink-soft": "#525B57",
        line: "#CBCFC3",
        "line-soft": "#DCDED4",
        panel: "#FFFFFF",
        forest: {
          DEFAULT: "#2F5D50",
          dark: "#1F4038",
        },
        brick: "#C1432E",
        steel: "#3B6E93",
        sand: "#D8CDAE",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
