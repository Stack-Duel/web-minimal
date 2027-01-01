import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AccountSettings } from "@/features/auth/settings/account-settings";
import { PreferenceSettings } from "@/features/auth/settings/preference-settings";
import { ProfileSettings } from "@/features/auth/settings/profile-settings";
import { getDraft, setDraft } from "@/shared/drafts/draft-store";
import { mockApi, requestsTo } from "../support/fake-api";
import { allLanguages, dylan, java, python } from "../support/players";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const saveProfile = "PUT /api/v1/me";
const saveLanguages = "PUT /api/v1/me/languages";
const saveVisibility = "PUT /api/v1/me/visibility";

function mockProfile(changes: Partial<typeof dylan> = {}) {
  signIn();
  mockApi({ "GET /api/v1/me": () => ({ body: { ...dylan, ...changes } }) });
}

async function editBio(text?: string) {
  const { user } = renderApp(<ProfileSettings />);
  const bio = await screen.findByRole("textbox", { name: "Bio" });
  await user.clear(bio);

  if (text) {
    await user.type(bio, text);
  }

  await user.click(screen.getByRole("button", { name: "Save changes" }));
}

describe("ProfileSettings", () => {
  it("saves the bio without touching the picture", async () => {
    mockProfile();
    mockApi({ [saveProfile]: () => ({ body: dylan }) });
    await editBio("New bio");

    const [request] = requestsTo(saveProfile);
    expect(await request.json()).toEqual({
      username: "dylan",
      bio: "New bio",
    });
  });

  it("still sends the username while it is locked", async () => {
    const usernameChangeableAt = "2999-01-15T12:00:00Z";
    mockProfile({ usernameChangeableAt });
    mockApi({
      [saveProfile]: () => ({ body: { ...dylan, usernameChangeableAt } }),
    });
    await editBio();

    expect(screen.getByRole("textbox", { name: "Username" })).toBeDisabled();
    expect(screen.getByText(/again on Jan 15, 2999/)).toBeVisible();
    const [request] = requestsTo(saveProfile);
    expect(await request.json()).toMatchObject({ username: "dylan", bio: "" });
  });

  it("allows a new username once the wait is over", async () => {
    mockProfile({ usernameChangeableAt: "2020-01-15T12:00:00Z" });
    renderApp(<ProfileSettings />);

    expect(
      await screen.findByRole("textbox", { name: "Username" }),
    ).toBeEnabled();
  });

  it("explains a taken username", async () => {
    mockProfile();
    mockApi({ [saveProfile]: () => ({ status: 409, body: {} }) });
    await editBio("New bio");

    expect(await screen.findByRole("alert")).toHaveTextContent("already taken");
  });

  it("rejects an invalid username until it is changed", async () => {
    mockProfile();
    const { user } = renderApp(<ProfileSettings />);
    const username = await screen.findByRole("textbox", { name: "Username" });
    await user.type(username, "!");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Use letters");
    expect(requestsTo(saveProfile)).toHaveLength(0);
    await user.type(username, "{Backspace}");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("makes a profile private", async () => {
    mockProfile();
    mockApi({
      [saveVisibility]: () => ({ body: { ...dylan, isPrivate: true } }),
    });
    const { user } = renderApp(<ProfileSettings />);
    await user.click(
      await screen.findByRole("button", { name: "Make private" }),
    );

    expect(
      await screen.findByRole("button", { name: "Make public" }),
    ).toBeVisible();
    const [request] = requestsTo(saveVisibility);
    expect(await request.json()).toEqual({ isPrivate: true });
  });

  it("reports a failed privacy change", async () => {
    mockProfile();
    mockApi({ [saveVisibility]: () => ({ status: 503, body: {} }) });
    const { user } = renderApp(<ProfileSettings />);
    await user.click(
      await screen.findByRole("button", { name: "Make private" }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent("Try again");
  });
});

describe("PreferenceSettings", () => {
  it("adds new languages last and drops unchecked ones", async () => {
    mockProfile();
    mockApi({
      "GET /api/v1/languages": () => ({ body: allLanguages }),
      "GET /api/v1/me/languages": () => ({ body: [python, java] }),
      [saveLanguages]: () => ({ body: [python] }),
    });
    const { user } = renderApp(<PreferenceSettings />);
    await user.click(await screen.findByRole("checkbox", { name: "Rust" }));
    await user.click(screen.getByRole("checkbox", { name: "Java" }));
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    const [request] = requestsTo(saveLanguages);
    expect(await request.json()).toEqual({ languages: ["python", "rust"] });
  });

  it("selects every language after the ranked ones, then clears them", async () => {
    mockProfile();
    mockApi({
      "GET /api/v1/languages": () => ({ body: allLanguages }),
      "GET /api/v1/me/languages": () => ({ body: [python] }),
      [saveLanguages]: () => ({ body: [] }),
    });
    const { user } = renderApp(<PreferenceSettings />);
    const all = await screen.findByRole("checkbox", {
      name: "Select all languages",
    });
    const save = screen.getByRole("button", { name: "Save changes" });
    expect(all).toBePartiallyChecked();

    await user.click(all);
    expect(all).toBeChecked();
    await user.click(save);
    await waitFor(() => expect(save).toBeEnabled());
    await user.click(all);
    expect(
      screen.getByText("Select at least one language to set an order."),
    ).toBeVisible();
    await user.click(save);
    await waitFor(() => expect(requestsTo(saveLanguages)).toHaveLength(2));

    const [everything, nothing] = requestsTo(saveLanguages);
    expect(await everything.json()).toEqual({
      languages: ["python", "java", "rust"],
    });
    expect(await nothing.json()).toEqual({ languages: [] });
  });

  it("reports languages that fail to save", async () => {
    mockProfile();
    mockApi({
      "GET /api/v1/languages": () => ({ body: allLanguages }),
      "GET /api/v1/me/languages": () => ({ body: [python] }),
      [saveLanguages]: () => ({ status: 503, body: {} }),
    });
    const { user } = renderApp(<PreferenceSettings />);
    await user.click(
      await screen.findByRole("button", { name: "Save changes" }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent("Try again");
  });

  it("recovers when languages fail to load", async () => {
    mockProfile();
    mockApi({
      "GET /api/v1/languages": () => ({ status: 500, body: {} }),
      "GET /api/v1/me/languages": () => ({ body: [] }),
    });
    const { user } = renderApp(<PreferenceSettings />);
    const retry = await screen.findByRole("button", { name: "Try again" });
    mockApi({ "GET /api/v1/languages": () => ({ body: allLanguages }) });
    await user.click(retry);

    expect(await screen.findByRole("checkbox", { name: "Rust" })).toBeVisible();
  });
});

describe("AccountSettings", () => {
  it("shows the account and a way to log out", () => {
    signIn();
    renderApp(<AccountSettings />);

    expect(screen.getByText("tester")).toBeVisible();
    expect(screen.getByRole("link", { name: "Log Out" })).toHaveAttribute(
      "href",
      "/auth/logout",
    );
  });

  it("clears saved code on log out", async () => {
    signIn();
    setDraft("two-sum", "python", "pass");
    const { user } = renderApp(<AccountSettings />);
    await user.click(screen.getByRole("link", { name: "Log Out" }));

    expect(getDraft("two-sum", "python")).toBe("");
  });
});

describe("access to settings", () => {
  it.each([
    ["profile", ProfileSettings],
    ["preferences", PreferenceSettings],
  ])("sends people without a profile from %s to setup", async (_name, Page) => {
    signIn();
    mockApi({ "GET /api/v1/me": () => ({ status: 404, body: {} }) });
    renderApp(<Page />);

    expect(await screen.findByText("Redirected to /welcome")).toBeVisible();
  });

  it.each([
    ["profile", ProfileSettings],
    ["account", AccountSettings],
    ["preferences", PreferenceSettings],
  ])("asks signed-out people on %s to sign up", (_name, Page) => {
    renderApp(<Page />);

    expect(screen.getByRole("link", { name: "Sign Up" })).toBeVisible();
  });
});
