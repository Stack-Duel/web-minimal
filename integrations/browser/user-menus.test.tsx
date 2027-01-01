import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MenuAuth } from "@/features/auth/menus/menu-auth";
import { SidebarUser } from "@/features/auth/menus/sidebar-user";
import { UserMenu } from "@/features/auth/menus/user-menu";
import { getDraft, setDraft } from "@/shared/drafts/draft-store";
import { mockApi } from "../support/fake-api";
import { dylan } from "../support/players";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

describe.each([
  ["navbar", UserMenu, "Get Started"],
  ["phone menu", MenuAuth, "Sign Up"],
])("%s", (_name, Menu, signUp) => {
  it("offers sign up when signed out", () => {
    renderApp(<Menu />);

    expect(screen.getByRole("link", { name: signUp })).toHaveAttribute(
      "href",
      "/auth/login?screen_hint=signup",
    );
  });

  it("offers log out when signed in", () => {
    signIn();
    renderApp(<Menu />);

    expect(screen.getByRole("link", { name: "Log Out" })).toHaveAttribute(
      "href",
      "/auth/logout",
    );
  });

  it("clears saved code on log out", async () => {
    signIn();
    setDraft("two-sum", "python", "pass");
    const { user } = renderApp(<Menu />);
    await user.click(screen.getByRole("link", { name: "Log Out" }));

    expect(getDraft("two-sum", "python")).toBe("");
  });
});

describe("sidebar", () => {
  it("offers sign up when signed out", () => {
    renderApp(<SidebarUser />);

    expect(screen.getByRole("link", { name: "Sign Up" })).toBeVisible();
  });

  it("shows the username once it loads", async () => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ body: dylan }) });
    const { user } = renderApp(<SidebarUser />);
    await user.click(await screen.findByRole("button", { name: /dylan/ }));

    expect(screen.getByRole("menuitem", { name: "Log Out" })).toBeVisible();
    expect(screen.getByRole("menuitem", { name: "Profile" })).toHaveAttribute(
      "href",
      "/profile/dylan",
    );
    expect(screen.getByRole("menuitem", { name: "Settings" })).toHaveAttribute(
      "href",
      "/settings",
    );
    expect(
      screen.queryByRole("menuitem", { name: "Finish setting up" }),
    ).not.toBeInTheDocument();
  });

  it.each([
    ["no username", { status: 404, body: {} }],
    ["no languages", { body: { ...dylan, isSetupComplete: false } }],
  ])("reminds people with %s to finish setting up", async (_case, reply) => {
    signIn();
    mockApi({ "GET /api/v1/me": () => reply });
    const { user } = renderApp(<SidebarUser />);
    await user.click(screen.getByRole("button", { name: /tester/ }));

    expect(
      await screen.findByRole("menuitem", { name: "Finish setting up" }),
    ).toHaveAttribute("href", "/welcome");
  });
});
