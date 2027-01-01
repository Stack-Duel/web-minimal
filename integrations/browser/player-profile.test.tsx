import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlayerProfile } from "@/features/auth/player/player-profile";
import { mockApi, requestsTo } from "../support/fake-api";
import { dylan, java, python } from "../support/players";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const route = "GET /api/v1/users/dylan";

function mockPlayer(isPrivate = false) {
  mockApi({
    [route]: () => ({
      body: isPrivate
        ? { ...dylan, bio: null, imageUrl: null, isPrivate }
        : { ...dylan, isPrivate },
    }),
    [`${route}/languages`]: () => ({ body: isPrivate ? [] : [python, java] }),
    [`${route}/submission-days`]: () => ({ body: [] }),
    [`${route}/submissions`]: () => ({ body: { results: [] } }),
  });
}

const today = new Date().toISOString().slice(0, 10);

const solved = {
  id: "submission-1",
  problemSlug: "two-sum",
  problemTitle: "Two Sum",
  status: "Accepted",
  language: "Python",
  languageVersion: "3.14",
  createdAt: "2027-01-01T00:00:00Z",
};

const languageNames = async () =>
  (await screen.findAllByRole("listitem")).map((item) => item.textContent);

describe("PlayerProfile", () => {
  it("shows another player's profile and languages, best first", async () => {
    mockPlayer();
    renderApp(<PlayerProfile username="dylan" />);

    expect(await screen.findByRole("heading", { name: "dylan" })).toBeVisible();
    expect(screen.getByText("Likes graphs")).toBeVisible();
    expect(screen.getByText("Member since Jan 15, 2026")).toBeVisible();
    expect(await languageNames()).toEqual(["Python", "Java"]);
    expect(
      screen.queryByRole("link", { name: "Edit profile" }),
    ).not.toBeInTheDocument();
  });

  it("hides the details of a private player", async () => {
    mockPlayer(true);
    renderApp(<PlayerProfile username="dylan" />);

    expect(await screen.findByText("This profile is private.")).toBeVisible();
    expect(screen.queryByText("No bio yet.")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Languages" }),
    ).not.toBeInTheDocument();
  });

  it("shows players their own private profile in full", async () => {
    signIn();
    mockPlayer(true);
    mockApi({
      "GET /api/v1/me": () => ({ body: { ...dylan, isPrivate: true } }),
      "GET /api/v1/me/languages": () => ({ body: [java] }),
    });
    renderApp(<PlayerProfile username="dylan" />);

    expect(
      await screen.findByRole("link", { name: "Edit profile" }),
    ).toHaveAttribute("href", "/settings/profile");
    expect(screen.getByText("Private")).toBeVisible();
    expect(screen.getByText("Likes graphs")).toBeVisible();
    expect(await languageNames()).toEqual(["Java"]);
  });

  it("explains a missing player", async () => {
    mockApi({ [route]: () => ({ status: 404, body: {} }) });
    renderApp(<PlayerProfile username="dylan" />);

    expect(await screen.findByText("Player not found")).toBeVisible();
  });

  it("offers a retry when the profile fails to load", async () => {
    mockApi({ [route]: () => ({ status: 500, body: {} }) });
    const { user } = renderApp(<PlayerProfile username="dylan" />);
    const retry = await screen.findByRole("button", { name: "Try again" });
    mockPlayer();
    await user.click(retry);

    expect(await screen.findByRole("heading", { name: "dylan" })).toBeVisible();
  });

  it("says when a player has no languages", async () => {
    mockPlayer();
    mockApi({ [`${route}/languages`]: () => ({ body: [] }) });
    renderApp(<PlayerProfile username="dylan" />);

    expect(await screen.findByText("No languages yet.")).toBeVisible();
  });

  it("still shows the profile when languages fail to load", async () => {
    mockPlayer();
    mockApi({ [`${route}/languages`]: () => ({ status: 500, body: {} }) });
    renderApp(<PlayerProfile username="dylan" />);

    expect(
      await screen.findByText("Languages could not be loaded."),
    ).toBeVisible();
    expect(screen.getByRole("heading", { name: "dylan" })).toBeVisible();
  });

  describe("submissions", () => {
    it("says when a player has none", async () => {
      mockPlayer();
      const { user } = renderApp(<PlayerProfile username="dylan" />);

      expect(
        await screen.findByText("No submission activity yet."),
      ).toBeVisible();
      await user.click(screen.getByRole("tab", { name: "Recent submissions" }));
      expect(await screen.findByText("No submissions yet.")).toBeVisible();
    });

    it("lists recent ones and links to their problems", async () => {
      mockPlayer();
      mockApi({
        [`${route}/submissions`]: () => ({ body: { results: [solved] } }),
      });
      const { user } = renderApp(<PlayerProfile username="dylan" />);
      await user.click(
        await screen.findByRole("tab", { name: "Recent submissions" }),
      );

      expect(
        await screen.findByRole("link", { name: "Two Sum" }),
      ).toHaveAttribute("href", "/problems/two-sum");
      expect(screen.getByText("Accepted")).toBeVisible();
      expect(screen.getByText(/Python 3\.14/)).toBeVisible();
    });

    it("counts them per day", async () => {
      mockPlayer();
      mockApi({
        [`${route}/submission-days`]: () => ({
          body: [{ date: today, count: 2 }],
        }),
      });
      renderApp(<PlayerProfile username="dylan" />);

      expect(
        await screen.findByText("2 submissions in the last year"),
      ).toBeVisible();
      expect(screen.getByText("1 day streak")).toBeVisible();
      expect(
        screen.getByRole("img", { name: /^2 submissions on/ }),
      ).toBeVisible();
    });

    it.each([
      ["signed in players their own with a login", true],
      ["everyone else without one", false],
    ])("asks for %s", async (_case, isMe) => {
      if (isMe) {
        signIn();
        mockApi({
          "GET /api/v1/me": () => ({ body: dylan }),
          "GET /api/v1/me/languages": () => ({ body: [] }),
        });
      }
      mockPlayer();
      renderApp(<PlayerProfile username="dylan" />);
      await screen.findByText("No submission activity yet.");

      const [request] = requestsTo(`${route}/submission-days`);
      expect(request.headers.has("Authorization")).toBe(isMe);
    });

    it("offers a retry when they fail to load", async () => {
      mockPlayer();
      mockApi({
        [`${route}/submission-days`]: () => ({ status: 500, body: {} }),
      });
      renderApp(<PlayerProfile username="dylan" />);

      expect(
        await screen.findByText("Submission activity could not be loaded."),
      ).toBeVisible();
    });
  });
});
