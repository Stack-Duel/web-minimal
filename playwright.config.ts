import { defineConfig, devices } from "@playwright/test";
import {
  API_PORT,
  apiEnv,
  SERVICES_PORT,
  servicesEnv,
  SITE_PORT,
  testEnv,
} from "./e2e/support/test-env";

const isCI = Boolean(process.env.CI);
const externalURL = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalURL ?? `http://localhost:${SITE_PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [["github"], ["html"]] : "html",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  webServer: externalURL
    ? undefined
    : [
        {
          command: "node e2e/support/external-services.mjs",
          url: `http://localhost:${SERVICES_PORT}/health`,
          env: servicesEnv,
        },
        {
          command: "exec e2e/support/start-api.sh",
          url: `http://localhost:${API_PORT}/api/v1/problems`,
          env: apiEnv,
          gracefulShutdown: { signal: "SIGTERM", timeout: 20_000 },
          timeout: 300_000,
        },
        {
          command: `pnpm build && pnpm start -p ${SITE_PORT}`,
          url: baseURL,
          env: testEnv,
          reuseExistingServer: !isCI,
          timeout: 180_000,
        },
      ],
});
