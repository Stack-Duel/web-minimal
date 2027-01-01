import { EditorView } from "@codemirror/view";
import { act, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SolveShell } from "@/app/problems/[slug]/solve/solve-shell";
import { useEditorStore } from "@/features/solver/editor/editor-store";
import { useDraftStore } from "@/shared/drafts/draft-store";
import { stopWatching } from "@/features/solver/run/submission-updates";
import { mockApi, requestsTo } from "../support/fake-api";
import { hub } from "../support/fake-hub";
import { dylan } from "../support/players";
import { setupRoute, twoSumSetup, twoSumSetups } from "../support/problems";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";
import { accepted, submission, wrongAnswer } from "../support/submissions";

const createRoute =
  "POST /api/v1/problems/two-sum/setups/javascript-26/submissions";
const readRoute = "GET /api/v1/submissions/submission-1";

const serverHas = (body = submission()) =>
  mockApi({ [readRoute]: () => ({ body }) });

const renderSolver = () =>
  renderApp(
    <SolveShell
      slug="two-sum"
      title="Two Sum"
      setups={twoSumSetups}
      description="The question"
    />,
  );

async function startCode(name: "Run" | "Submit" = "Run") {
  const view = renderSolver();
  await screen.findByRole("textbox", { name: "Code editor" });
  await waitFor(() => expect(screen.getByRole("button", { name })).toBeEnabled());
  await view.user.click(screen.getByRole("button", { name }));
  return view;
}

describe("running code", () => {
  beforeEach(() => {
    useEditorStore.setState(useEditorStore.getInitialState(), true);
    useDraftStore.setState(useDraftStore.getInitialState(), true);
    signIn();
    mockApi({
      [setupRoute("javascript-26")]: () => ({ body: twoSumSetup }),
      "GET /api/v1/me/languages": () => ({ body: [] }),
      [createRoute]: () => ({ status: 201, body: submission() }),
    });
    serverHas();
  });

  afterEach(() => {
    stopWatching();
    vi.useRealTimers();
  });

  describe("sending", () => {
    it.each(["Run", "Submit"] as const)("%s sends the starter code", async (kind) => {
      await startCode(kind);

      expect(await screen.findByText("Queued")).toBeVisible();
      await expect(requestsTo(createRoute)[0].json()).resolves.toEqual({
        kind,
        sourceCode: twoSumSetup.starterCode,
      });
    });

    it.each([
      ["{Control>}{Enter}{/Control}", "Run"],
      ["{Control>}k{/Control}", "Submit"],
    ])("%s in the editor sends a %s", async (keys, kind) => {
      const { user } = renderSolver();
      const editor = await screen.findByRole("textbox", { name: "Code editor" });
      await waitFor(() =>
        expect(screen.getByRole("button", { name: "Run" })).toBeEnabled(),
      );
      act(() => editor.focus());
      await user.keyboard(keys);

      await waitFor(() => expect(requestsTo(createRoute)).toHaveLength(1));
      await expect(requestsTo(createRoute)[0].json()).resolves.toEqual({
        kind,
        sourceCode: twoSumSetup.starterCode,
      });
    });

    it.each([
      ["Run", "Ctrl+↵", "Control+Enter"],
      ["Submit", "Ctrl+K", "Control+K"],
    ])("%s shows its shortcut", async (name, shown, announced) => {
      renderSolver();
      const button = await screen.findByRole("button", { name });

      expect(button).toHaveTextContent(shown);
      expect(button).toHaveAttribute("aria-keyshortcuts", announced);
    });

    it("ignores shortcuts while code is running", async () => {
      const { user } = await startCode();
      await waitFor(() => expect(hub.watched).toEqual(["submission-1"]));
      const editor = screen.getByRole("textbox", { name: "Code editor" });
      act(() => editor.focus());
      await user.keyboard("{Control>}k{Enter}{/Control}");

      expect(requestsTo(createRoute)).toHaveLength(1);
      expect(editor.querySelectorAll(".cm-line")).toHaveLength(1);
    });

    it("sends what was just typed", async () => {
      const { user } = renderSolver();
      const editor = await screen.findByRole("textbox", { name: "Code editor" });
      await waitFor(() =>
        expect(screen.getByRole("button", { name: "Run" })).toBeEnabled(),
      );
      act(() =>
        EditorView.findFromDOM(editor)?.dispatch({
          changes: { from: 0, insert: "//new" },
        }),
      );
      await user.click(screen.getByRole("button", { name: "Run" }));

      await waitFor(() => expect(requestsTo(createRoute)).toHaveLength(1));
      const { sourceCode } = await requestsTo(createRoute)[0].json();
      expect(sourceCode).toContain("//new");
    });

    it("locks both buttons until the code has finished", async () => {
      await startCode();
      await waitFor(() => expect(hub.watched).toEqual(["submission-1"]));
      expect(screen.getByRole("button", { name: "Run" })).toBeDisabled();
      expect(screen.getByRole("button", { name: "Submit" })).toBeDisabled();

      serverHas(accepted);
      act(() => hub.reportChange());

      await waitFor(() =>
        expect(screen.getByRole("button", { name: "Run" })).toBeEnabled(),
      );
    });
  });

  describe("live updates", () => {
    it("shows each change, then closes the connection", async () => {
      await startCode();
      await waitFor(() => expect(hub.watched).toEqual(["submission-1"]));

      serverHas(submission({ status: "Running" }));
      act(() => hub.reportChange());
      expect(await screen.findByText("Running")).toBeVisible();

      serverHas(accepted);
      act(() => hub.reportChange());
      expect(
        await screen.findByText("1 of 1 tests passed · 12 ms · 2.0 MB"),
      ).toBeVisible();
      await waitFor(() => expect(hub.stops).toBe(1));
    });

    it("closes the connection even if the player has left the page", async () => {
      const { unmount } = await startCode();
      await waitFor(() => expect(hub.watched).toEqual(["submission-1"]));
      unmount();

      serverHas(accepted);
      hub.reportChange();

      await waitFor(() => expect(hub.stops).toBe(1));
    });

    it.each([
      ["cannot connect", () => hub.goDown(), () => {}],
      ["drops", () => {}, () => hub.disconnect()],
    ])("keeps checking when the connection %s", async (_name, before, after) => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      before();
      await startCode();
      await waitFor(() => expect(requestsTo(readRoute)).not.toHaveLength(0));
      act(after);
      await act(() => vi.advanceTimersByTimeAsync(100));

      serverHas(accepted);
      await act(() => vi.advanceTimersByTimeAsync(2_500));

      expect(await screen.findByText(/1 of 1 tests passed/)).toBeVisible();
    });
  });

  describe("results", () => {
    it("opens the first failed test, without showing hidden values", async () => {
      serverHas(wrongAnswer);
      const { user } = await startCode("Submit");

      expect(
        await screen.findByRole("tab", { name: "Hidden 2, failed" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(screen.getByText(/This test is hidden/)).toBeVisible();

      act(() => screen.getByRole("tab", { name: "Hidden 2, failed" }).focus());
      await user.keyboard("{ArrowLeft}");
      expect(screen.getByText("checking pairs")).toBeVisible();
      expect(screen.getAllByText("[0,1]")).toHaveLength(2);
    });

    it.each([
      ["Run", true],
      ["Submit", false],
    ] as const)("after an accepted %s, asks to submit: %s", async (kind, asks) => {
      serverHas({ ...accepted, kind });
      await startCode(kind);
      await screen.findByText(/1 of 1 tests passed/);

      expect(
        screen.queryByText(/Submit your code to solve the problem/) !== null,
      ).toBe(asks);
    });

    it("shows the compiler output instead of the tests", async () => {
      serverHas({
        ...wrongAnswer,
        status: "CompileError",
        compileOutput: "missing semicolon",
      });
      await startCode();

      expect(await screen.findByText("missing semicolon")).toBeVisible();
      expect(
        screen.queryByRole("tab", { name: /Example 1/ }),
      ).not.toBeInTheDocument();
    });

    it("takes the blame when the engine fails", async () => {
      serverHas(submission({ status: "Failed" }));
      await startCode();

      expect(
        await screen.findByText(/Something went wrong on our side/),
      ).toBeVisible();
    });
  });

  describe("refused code", () => {
    it.each([
      [400, /Write some code first/],
      [403, /can't submit code/],
      [404, /Set up your profile/],
      [409, /Wait for your other submissions/],
      [429, /too often/],
      [503, /can't be run right now/],
      [500, /could not be sent/],
    ])("explains a %i", async (status, message) => {
      mockApi({
        [createRoute]: () => ({ status, body: {} }),
        "GET /api/v1/me": () => ({ status: 404, body: {} }),
      });
      await startCode();

      expect(await screen.findByRole("alert")).toHaveTextContent(message);
      expect(screen.getByRole("button", { name: "Run" })).toBeEnabled();
    });

    it("asks players with a profile to refresh when the setup is gone", async () => {
      mockApi({
        [createRoute]: () => ({ status: 404, body: {} }),
        "GET /api/v1/me": () => ({ body: dylan }),
      });
      await startCode();

      expect(await screen.findByRole("alert")).toHaveTextContent(
        /This problem has changed/,
      );
      expect(
        screen.queryByRole("link", { name: "Set up profile" }),
      ).not.toBeInTheDocument();
    });
  });
});
