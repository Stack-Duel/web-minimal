import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MenuAuth } from "@/features/auth/menus/menu-auth";
import { SidebarUser } from "@/features/auth/menus/sidebar-user";
import { UserMenu } from "@/features/auth/menus/user-menu";
import { mockApi } from "../support/fake-api";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const profile = {
  username: "dylan",
  bio: null,
  imageUrl: null,
  isPrivate: false,
  createdAt: "2026-01-01T00:00:00Z",
};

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
});

describe("sidebar", () => {
  it("offers sign up when signed out", () => {
    renderApp(<SidebarUser />);

    expect(screen.getByRole("link", { name: "Sign Up" })).toBeVisible();
  });

  it("shows the username once it loads", async () => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ body: profile }) });
    const { user } = renderApp(<SidebarUser />);
    await user.click(await screen.findByRole("button", { name: /dylan/ }));

    expect(screen.getByRole("menuitem", { name: "Log Out" })).toBeVisible();
    expect(
      screen.queryByRole("menuitem", { name: "Finish setting up" }),
    ).not.toBeInTheDocument();
  });

  it("reminds people without a username to finish setting up", async () => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ status: 404, body: {} }) });
    const { user } = renderApp(<SidebarUser />);
    await user.click(screen.getByRole("button", { name: /tester/ }));

    expect(
      await screen.findByRole("menuitem", { name: "Finish setting up" }),
    ).toHaveAttribute("href", "/welcome");
  });
});
