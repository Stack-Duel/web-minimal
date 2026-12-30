import { describe, expect, it } from "vitest";
import { redirectAfterLogin } from "@/features/auth/server/redirect-after-login";
import { mockApi } from "../support/fake-api";

type LoginArguments = Parameters<typeof redirectAfterLogin>;

async function destination(
  status: number,
  returnTo?: string,
  isSetupComplete = true,
) {
  mockApi({ "GET /api/v1/me": () => ({ status, body: { isSetupComplete } }) });
  const response = await redirectAfterLogin(
    null,
    { appBaseUrl: "https://stackduel.test", returnTo } as LoginArguments[1],
    { tokenSet: { accessToken: "token" } } as LoginArguments[2],
  );
  return response.headers.get("location");
}

describe("redirectAfterLogin", () => {
  it("sends new people to choose a username", async () => {
    await expect(destination(404)).resolves.toBe(
      "https://stackduel.test/welcome",
    );
  });

  it("sends people with unfinished setup back to it", async () => {
    await expect(destination(200, "/problems", false)).resolves.toBe(
      "https://stackduel.test/welcome",
    );
  });

  it("sends everyone else back to where they were", async () => {
    await expect(destination(200, "/problems/two-sum/solve")).resolves.toBe(
      "https://stackduel.test/problems/two-sum/solve",
    );
  });

  it("does not block login when the API is down", async () => {
    await expect(destination(503)).resolves.toBe(
      "https://stackduel.test/problems",
    );
  });

  it("reports a failed login", async () => {
    const response = await redirectAfterLogin(
      new Error("denied") as LoginArguments[0],
      {},
      null,
    );

    expect(response.status).toBe(500);
  });
});
