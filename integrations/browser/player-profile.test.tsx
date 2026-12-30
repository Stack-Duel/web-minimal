import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PlayerProfile } from "@/features/auth/player/player-profile";
import { mockApi } from "../support/fake-api";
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
  });
}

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
});
