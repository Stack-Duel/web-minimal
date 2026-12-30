import { screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SolveShell } from "@/app/problems/[slug]/solve/solve-shell";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

const renderSolver = () =>
  renderApp(
    <SolveShell slug="two-sum" title="Two Sum" description="The question" />,
  );

const usePhone = () =>
  vi.spyOn(window, "matchMedia").mockImplementation(
    () =>
      ({
        matches: true,
        addEventListener() {},
        removeEventListener() {},
      }) as unknown as MediaQueryList,
  );

describe("SolveShell", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(["Run", "Submit"])("keeps %s locked", async (name) => {
    signIn();
    renderSolver();

    expect(await screen.findByRole("button", { name })).toBeDisabled();
  });

  it("explains that code cannot run yet", async () => {
    const { user } = renderSolver();
    (await screen.findByRole("tab", { name: "Tests" })).focus();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByText(/Running code isn.t available yet/)).toBeVisible();
  });

  it("splits a pane by keyboard, then resets the layout", async () => {
    const { user } = renderSolver();
    const chooseFrom = async (menu: string, item: string) => {
      (await screen.findByRole("button", { name: menu })).focus();
      await user.keyboard("{Enter}");
      (await screen.findByRole("menuitem", { name: item })).focus();
      await user.keyboard("{Enter}");
    };
    await screen.findByRole("textbox", { name: "Code editor" });

    await chooseFrom("Split options for Tests", "Split right");
    await waitFor(() => expect(screen.getAllByRole("tablist")).toHaveLength(4));
    await chooseFrom("Workspace options", "Reset layout");
    await waitFor(() => expect(screen.getAllByRole("tablist")).toHaveLength(3));
  });

  it("shows one row of tabs on a phone, problem first", async () => {
    usePhone();
    renderSolver();

    const tabs = await screen.findAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      "Problem",
      "Code",
      "Tests",
      "Submission",
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });
});
