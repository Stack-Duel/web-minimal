import { generateSessionCookie } from "@auth0/nextjs-auth0/testing";
import type { Page } from "@playwright/test";
import { SERVICES_PORT, testEnv } from "./test-env";

const ONE_HOUR = 3600;

export async function createToken(sub = `auth0|${crypto.randomUUID()}`) {
  const response = await fetch(
    `http://localhost:${SERVICES_PORT}/token?sub=${encodeURIComponent(sub)}`,
  );
  const { token } = await response.json();
  return token as string;
}

export async function signIn(page: Page) {
  const scope = "openid profile email offline_access";
  const sub = `auth0|${crypto.randomUUID()}`;
  const accessToken = await createToken(sub);
  const value = await generateSessionCookie(
    {
      user: { sub, nickname: "tester" },
      tokenSet: {
        accessToken,
        audience: testEnv.AUTH0_AUDIENCE,
        scope,
        requestedScope: scope,
        expiresAt: Math.floor(Date.now() / 1000) + ONE_HOUR,
      },
    },
    { secret: testEnv.AUTH0_SECRET },
  );
  await page
    .context()
    .addCookies([{ name: "__session", value, url: testEnv.APP_BASE_URL }]);
  return accessToken;
}
