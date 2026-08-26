import type { Config } from "tailwindcss";

export default {
  theme: {
    extend: {
      colors: {
        primary: "#971B2F",
        ink: {
          DEFAULT: "#4B4F5A",
          muted: "#6D717A",
        },
        icon: "#3A3B3A",
        white: "#FFFFFF",
        "surface-muted": "#F3F4F6",
        border: "#E5E6E8",
      },
      fontFamily: {
        sans: ["var(--font-lato)", "sans-serif"],
      },
      boxShadow: {
        navbar: "var(--navbar-shadow)",
        mega: "var(--mega-shadow)",
      },
    },
  },
} satisfies Config;
