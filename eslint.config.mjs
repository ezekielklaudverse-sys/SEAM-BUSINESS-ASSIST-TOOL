import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", ".open-next/**", ".sst/**", "node_modules/**", "AI-Small-Business-Tools/**"] },
  ...nextVitals,
  ...nextTs,
];

export default config;
