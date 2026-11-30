import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { espresso: "#3B241C", mocha: "#76513C", cream: "#F7F0E6", caramel: "#C89B5C", sage: "#89927B" }, fontFamily: { display: ["Georgia", "serif"], sans: ["Arial", "sans-serif"] } } },
  plugins: []
};
export default config;