import { afterEach, vi } from "vitest";
import { session, signOut } from "./session";

vi.mock("@auth0/nextjs-auth0/client", () => ({
  useUser: () => ({ user: session.user, isLoading: false }),
  getAccessToken: async () => "access-token",
}));

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  redirect: (path: string) => {
    throw new Error(`Redirected to ${path}`);
  },
}));

afterEach(signOut);
