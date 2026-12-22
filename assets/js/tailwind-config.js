/* ==========================================================================
   Tailwind CSS Runtime Theme Configuration
   Loaded immediately after the Tailwind CDN script.
   ========================================================================== */

tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        paper: "#F7F6F2",
        parchment: "#EFECE4",
        obsidian: "#141413",
        vault: "#0D0D0C",
        charcoal: "#151513",
        taupe: "#5C5A55",
        warmwhite: "#F5F4EF",
        gold: {
          DEFAULT: "#C89B2B",
          dark: "#B8891F",
          luminous: "#D9AE42",
          light: "#E3BE59",
          deep: "#966F17",
        },
        sage: "#2E7D5B",
        terracotta: "#B84A39",
      },
    },
  },
};
