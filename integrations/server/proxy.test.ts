import { generateSessionCookie } from "@auth0/nextjs-auth0/testing";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "@/proxy";
import { env } from "@/shared/env";

const site = "https://stackduel.test";

async function visit(path: string, session?: string) {
  const headers = session ? { cookie: `__session=${session}` } : undefined;
  const response = await proxy(new NextRequest(`${site}${path}`, { headers }));
  return response.headers.get("location");
}

describe("proxy", () => {
  it.each(["/settings", "/settings/profile", "/welcome"])(
    "sends signed out visitors home from %s",
    async (path) => {
      await expect(visit(path)).resolves.toBe(`${site}/`);
    },
  );

  it("sends visitors with a broken session home", async () => {
    await expect(visit("/settings/profile", "broken")).resolves.toBe(
      `${site}/`,
    );
  });

  it("lets signed in players through", async () => {
    const session = await generateSessionCookie(
      { user: { sub: "auth0|player" } },
      { secret: env.AUTH0_SECRET },
    );

    await expect(visit("/settings/profile", session)).resolves.toBeNull();
  });
});
