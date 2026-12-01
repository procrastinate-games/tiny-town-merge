import { readFileSync } from "node:fs";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const pkg = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

export default defineConfig({
  plugins: [react()],
  define: {
    __GAME_VERSION__: JSON.stringify(
      process.env.VITE_GAME_VERSION || pkg.version,
    ),
    __GAME_COMMIT__: JSON.stringify(process.env.VITE_GAME_COMMIT || ""),
    __BUILD_DATE__: JSON.stringify(process.env.VITE_BUILD_DATE || ""),
  },
  test: { include: ["src/tests/**/*.test.ts"] },
});
