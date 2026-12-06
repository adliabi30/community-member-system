import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tifid: {
          primary: "#119b91",
          dark: "#073b3a",
          accent: "#5bc8be",
          deep: "#052f2e",
          soft: "#d8f0ed",
          surface: "#f4f8f7",
          ink: "#182a2d",
        },
      },
    },
  },
  plugins: [],
};

export default config;
