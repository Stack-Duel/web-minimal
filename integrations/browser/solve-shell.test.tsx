import { screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SolveShell } from "@/app/problems/[slug]/solve/solve-shell";
import { useEditorStore } from "@/features/solver/editor/editor-store";
import { useDraftStore } from "@/shared/drafts/draft-store";
import { mockApi } from "../support/fake-api";
import { setupRoute, twoSumSetup, twoSumSetups } from "../support/problems";
import { renderApp } from "../support/render-app";

const route = setupRoute("javascript-26");

const renderSolver = (setups = twoSumSetups) =>
  renderApp(
    <SolveShell
      slug="two-sum"
      title="Two Sum"
      setups={setups}
      description="The question"
    />,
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
  beforeEach(() => {
    useEditorStore.setState(useEditorStore.getInitialState(), true);
    useDraftStore.setState(useDraftStore.getInitialState(), true);
    mockApi({
      [route]: () => ({ body: twoSumSetup }),
      "GET /api/v1/me/languages": () => ({ body: [] }),
    });
  });

  afterEach(() => vi.restoreAllMocks());

  it("opens with the starter code and the example tests", async () => {
    renderSolver();

    expect(
      await screen.findByRole("textbox", { name: "Code editor" }),
    ).toHaveTextContent("function twoSum(nums, target) {}");
    expect(await screen.findByText(/nums = \[2,7,11,15\]/)).toBeVisible();
    expect(screen.getByText("[0,1]")).toBeVisible();
  });

  it("shows the classes a problem provides", async () => {
    mockApi({
      [route]: () => ({
        body: { ...twoSumSetup, providedCode: "class ListNode {}" },
      }),
    });
    const { user } = renderSolver();
    await user.click(
      await screen.findByRole("button", { name: "Provided classes" }),
    );

    expect(screen.getByText("class ListNode {}")).toBeVisible();
  });

  it("says so when there are no example tests", async () => {
    mockApi({
      [route]: () => ({ body: { ...twoSumSetup, sampleTestCases: [] } }),
    });
    renderSolver();

    expect(
      await screen.findByText("This problem has no example tests."),
    ).toBeVisible();
  });

  it("explains when a problem has no setup, and hides the language", async () => {
    renderSolver([]);

    expect(
      await screen.findAllByText("This problem has no setup yet."),
    ).toHaveLength(2);
    expect(
      screen.queryByRole("combobox", { name: "Language" }),
    ).not.toBeInTheDocument();
  });

  it.each([
    ["several languages and one version", twoSumSetups, true, false],
    [
      "one language and several versions",
      twoSumSetups.filter(({ language }) => language === "python"),
      false,
      true,
    ],
    [
      "one language and one version",
      twoSumSetups.filter(({ language }) => language === "javascript"),
      false,
      false,
    ],
  ])(
    "only unlocks lists with a choice: %s",
    async (_name, setups, canPickLanguage, canPickVersion) => {
      mockApi({
        [setupRoute("python-3.15")]: () => ({ body: twoSumSetup }),
      });
      renderSolver(setups);
      const isEnabled = (name: string) =>
        !screen.getByRole("combobox", { name }).hasAttribute("disabled");
      await screen.findByRole("combobox", { name: "Language" });

      expect(isEnabled("Language")).toBe(canPickLanguage);
      expect(isEnabled("Version")).toBe(canPickVersion);
    },
  );

  it("retries when the setup fails to load", async () => {
    mockApi({ [route]: () => ({ status: 503, body: {} }) });
    const { user } = renderSolver();
    const [retry] = await screen.findAllByRole("button", { name: /try again/i });
    mockApi({ [route]: () => ({ body: twoSumSetup }) });
    await user.click(retry);

    expect(
      await screen.findByRole("textbox", { name: "Code editor" }),
    ).toHaveTextContent("function twoSum");
  });

  it("asks signed out players to log in before running code", async () => {
    renderSolver();

    expect(
      await screen.findByRole("link", { name: "Log in to run code" }),
    ).toHaveAttribute(
      "href",
      "/auth/login?returnTo=%2Fproblems%2Ftwo-sum%2Fsolve",
    );
    expect(
      screen.queryByRole("button", { name: "Run" }),
    ).not.toBeInTheDocument();
  });

  it("explains where results will appear", async () => {
    const { user } = renderSolver();
    (await screen.findByRole("tab", { name: "Tests" })).focus();
    await user.keyboard("{ArrowRight}");

    expect(
      screen.getByText("Run or submit your code to see the result."),
    ).toBeVisible();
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
