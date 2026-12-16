import type { TestUserConfig } from "vitest/config";

import { loadEnv } from "vite";

export const createVitestTestConfig = (testingType: string): TestUserConfig => {
  return {
    root: "./",
    globals: true,
    isolate: false,
    passWithNoTests: true,
    include: [`tests/${testingType}/**/*.test.ts`],
    env: loadEnv("test", process.cwd(), ""),
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      reportsDirectory: `coverage/${testingType}`,
      include: ["src/**/*.ts"],
      // Entrypoint only wires the app together; it is not unit-testable.
      exclude: ["src/main.ts"],
    },
  };
};
