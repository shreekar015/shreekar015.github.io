import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#0B1220", panel: "#111C30", accent: "#4F8CFF", cyan: "#27B8E8" } } },
  plugins: []
};
export default config;