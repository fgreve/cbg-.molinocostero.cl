import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#365314",
        "primary-light": "#65A30D",
        accent: "#0369A1",
        "bg-main": "#F7FEE7",
        "text-primary": "#1A2E05",
      },
    },
  },
  plugins: [],
};
export default config;
