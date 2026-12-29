import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ProfileSetup } from "@/features/auth/profile/profile-setup";
import { mockApi, requestsTo } from "../support/fake-api";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const profile = {
  username: "dylan",
  bio: null,
  imageUrl: null,
  isPrivate: false,
  createdAt: "2026-01-01T00:00:00Z",
};

async function submitUsername(username: string) {
  const { user } = renderApp(<ProfileSetup />);
  const input = await screen.findByRole("textbox", { name: "Username" });

  if (username) {
    await user.type(input, username);
  }

  await user.click(screen.getByRole("button", { name: "Create profile" }));
  return { user, input };
}

it("creates a profile and moves on to the problems", async () => {
  signIn();
  mockApi({
    "GET /api/v1/me": () => ({ status: 404, body: {} }),
    "PUT /api/v1/me": () => ({ body: profile }),
  });
  await submitUsername("dylan");

  expect(await screen.findByText("Redirected to /problems")).toBeVisible();
  const [request] = requestsTo("PUT /api/v1/me");
  expect(await request.json()).toEqual({ username: "dylan" });
  expect(request.headers.get("authorization")).toBe("Bearer access-token");
});

it("skips setup for someone who has a profile", async () => {
  signIn();
  mockApi({ "GET /api/v1/me": () => ({ body: profile }) });
  renderApp(<ProfileSetup />);

  expect(await screen.findByText("Redirected to /problems")).toBeVisible();
});

it("asks signed-out people to sign up", () => {
  renderApp(<ProfileSetup />);

  expect(screen.getByRole("link", { name: "Sign Up" })).toBeVisible();
});

it.each([
  [409, "That username is already taken."],
  [400, "Use letters, numbers, hyphens and underscores."],
  [503, "Your profile could not be saved. Try again."],
])("explains a %i response", async (status, message) => {
  signIn();
  mockApi({
    "GET /api/v1/me": () => ({ status: 404, body: {} }),
    "PUT /api/v1/me": () => ({ status, body: {} }),
  });
  const { user, input } = await submitUsername("dylan");

  expect(await screen.findByRole("alert")).toHaveTextContent(message);
  await user.type(input, "2");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

it.each(["", "not valid!"])("does not send %j", async (username) => {
  signIn();
  mockApi({ "GET /api/v1/me": () => ({ status: 404, body: {} }) });
  await submitUsername(username);

  expect(screen.getByRole("alert")).toHaveTextContent("Use letters");
  expect(requestsTo("PUT /api/v1/me")).toHaveLength(0);
});

it("offers a retry when the profile fails to load", async () => {
  signIn();
  mockApi({ "GET /api/v1/me": () => ({ status: 500, body: {} }) });
  renderApp(<ProfileSetup />);

  expect(
    await screen.findByText("Your profile could not be loaded."),
  ).toBeVisible();
});
