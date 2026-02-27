import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#f47b25",
        "background-light": "#f8f7f5",
        "background-dark": "#221710",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans"],
      },
    },
  },
};

export default config;
