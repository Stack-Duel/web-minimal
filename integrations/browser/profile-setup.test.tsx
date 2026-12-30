import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfileSetup } from "@/features/auth/profile/profile-setup";
import { mockApi, requestsTo } from "../support/fake-api";
import { allLanguages, dylan, python } from "../support/players";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

async function submitUsername(username: string) {
  const { user } = renderApp(<ProfileSetup />);
  const input = await screen.findByRole("textbox", { name: "Username" });

  if (username) {
    await user.type(input, username);
  }

  await user.click(screen.getByRole("button", { name: "Create profile" }));
  return { user, input };
}

const newProfile = { ...dylan, isSetupComplete: false };

function mockLanguages() {
  mockApi({
    "GET /api/v1/languages": () => ({ body: allLanguages }),
    "GET /api/v1/me/languages": () => ({ body: [] }),
  });
}

describe("ProfileSetup", () => {
  describe("choosing a username", () => {
    it("creates a profile, then asks for languages", async () => {
      signIn();
      mockLanguages();
      mockApi({
        "GET /api/v1/me": () => ({ status: 404, body: {} }),
        "PUT /api/v1/me": () => ({ body: newProfile }),
        "PUT /api/v1/me/languages": () => ({ body: [python] }),
      });
      const { user } = await submitUsername("dylan");
      await user.click(await screen.findByRole("checkbox", { name: "Python" }));
      await user.click(screen.getByRole("button", { name: "Finish setup" }));

      expect(await screen.findByText("Redirected to /problems")).toBeVisible();
      const [languages] = requestsTo("PUT /api/v1/me/languages");
      expect(await languages.json()).toEqual({ languages: ["python"] });
      const [request] = requestsTo("PUT /api/v1/me");
      expect(await request.json()).toEqual({ username: "dylan" });
      expect(request.headers.get("authorization")).toBe("Bearer access-token");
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
  });

  describe("choosing languages", () => {
    it("lets people skip choosing languages", async () => {
      signIn();
      mockLanguages();
      mockApi({
        "GET /api/v1/me": () => ({ body: newProfile }),
        "PUT /api/v1/me/languages": () => ({ body: [] }),
      });
      const { user } = renderApp(<ProfileSetup />);

      expect(
        await screen.findByRole("button", { name: "Finish setup" }),
      ).toBeDisabled();
      await user.click(screen.getByRole("button", { name: "Skip for now" }));

      expect(await screen.findByText("Redirected to /problems")).toBeVisible();
      const [request] = requestsTo("PUT /api/v1/me/languages");
      expect(await request.json()).toEqual({ languages: [] });
    });
  });

  it("skips setup for someone who has finished it", async () => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ body: dylan }) });
    renderApp(<ProfileSetup />);

    expect(await screen.findByText("Redirected to /problems")).toBeVisible();
  });

  it("asks signed-out people to sign up", () => {
    renderApp(<ProfileSetup />);

    expect(screen.getByRole("link", { name: "Sign Up" })).toBeVisible();
  });

  it("offers a retry when the profile fails to load", async () => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ status: 500, body: {} }) });
    const { user } = renderApp(<ProfileSetup />);
    const retry = await screen.findByRole("button", { name: "Try again" });
    mockApi({ "GET /api/v1/me": () => ({ status: 404, body: {} }) });
    await user.click(retry);

    expect(
      await screen.findByRole("textbox", { name: "Username" }),
    ).toBeVisible();
  });
});
