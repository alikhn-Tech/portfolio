import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

/**
 * ESLint 9 flat config. Replaces `.eslintrc.json` ("next/core-web-vitals"),
 * which Next.js 16 / ESLint 9 no longer read.
 */
const config = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "out/**", "node_modules/**", "studio/**"],
  },
];

export default config;
