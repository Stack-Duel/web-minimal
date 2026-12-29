export const API_PORT = 5299;
export const SITE_PORT = 3100;

export const testEnv = {
  NEXT_PUBLIC_API_URL: `http://localhost:${API_PORT}`,
  APP_BASE_URL: `http://localhost:${SITE_PORT}`,
  AUTH0_DOMAIN: "auth.invalid",
  AUTH0_CLIENT_ID: "test-client",
  AUTH0_CLIENT_SECRET: "test-client-secret",
  AUTH0_AUDIENCE: "https://api.invalid",
  AUTH0_SECRET: "test-session-secret-test-session-secret",
};
