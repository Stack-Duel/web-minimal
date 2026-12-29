import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const fromRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fromRoot("./"),
      "server-only": fromRoot("./node_modules/server-only/empty.js"),
    },
  },
  test: {
    env: {
      NEXT_PUBLIC_API_URL: "http://api.test",
      APP_BASE_URL: "https://stackduel.test",
      AUTH0_DOMAIN: "auth.test",
      AUTH0_CLIENT_ID: "client",
      AUTH0_CLIENT_SECRET: "secret",
      AUTH0_AUDIENCE: "https://api.test",
      AUTH0_SECRET: "test-session-secret-test-session-secret",
    },
    coverage: {
      provider: "v8",
      reporter: ["text-summary", "html", "lcov"],
      include: ["{app,features,shared}/**/*.{ts,tsx}"],
      exclude: [
        "**/*.test.{ts,tsx}",
        "shared/api/generated/**",
        "shared/ui/**",
        "app/**/{layout,page}.tsx",
        "app/opengraph-image.tsx",
        "features/landing/**/{background-ripple,wobble-card,duel-video}.tsx",
      ],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "jsdom",
          include: ["{app,features,shared}/**/*.test.{ts,tsx}"],
          setupFiles: ["./integrations/support/setup-browser.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "integration-browser",
          environment: "jsdom",
          include: ["integrations/browser/**/*.test.tsx"],
          setupFiles: [
            "./integrations/support/setup-browser.ts",
            "./integrations/support/setup-session.ts",
            "./integrations/support/setup-fetch.ts",
          ],
        },
      },
      {
        extends: true,
        test: {
          name: "integration-server",
          environment: "node",
          include: ["integrations/server/**/*.test.ts"],
          setupFiles: [
            "./integrations/support/setup-server.ts",
            "./integrations/support/setup-fetch.ts",
          ],
        },
      },
    ],
  },
});
