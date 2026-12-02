import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    files: ["tests/run.cjs"],
    // The test entry point uses a CommonJS require hook to load TypeScript.
    rules: { "@typescript-eslint/no-require-imports": "off" }
  }
]);
