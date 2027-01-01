import { screen, waitFor } from "@testing-library/react";
import { useQuery } from "@tanstack/react-query";
import { beforeEach, describe, expect, it } from "vitest";
import { submissionQuery } from "@/features/solver/run/submission-queries";
import { useSubmissionFilterStore } from "@/features/submissions/filters/submission-filter-store";
import { ProblemSubmissions } from "@/features/submissions/list/problem-submissions";
import type { Schemas } from "@/shared/api/client";
import { mockApi, requestsTo } from "../support/fake-api";
import { renderApp } from "../support/render-app";
import { signIn, signOut } from "../support/session";
import { accepted, submission } from "../support/submissions";

const route = "GET /api/v1/problems/two-sum/submissions";

const newest: Schemas["ProblemSubmission"] = {
  id: "1",
  username: "dylan",
  status: "Accepted",
  language: "Python",
  languageVersion: "3.14",
  sourceCode: "return 1",
  runtimeMs: 12,
  memoryKb: 2048,
  createdAt: "2027-01-01T00:00:00.1234567Z",
};

const oldest = { ...newest, id: "2", username: "visitor" };

const lastQuery = () =>
  Object.fromEntries(new URL(requestsTo(route).at(-1)!.url).searchParams);

function mockPages() {
  mockApi({
    [route]: ({ url }) => {
      const page = Number(new URL(url).searchParams.get("page"));
      return {
        body: {
          results: page === 1 ? [newest] : [oldest],
          page,
          hasNext: page === 1,
        },
      };
    },
  });
}

describe("ProblemSubmissions", () => {
  beforeEach(() => {
    useSubmissionFilterStore.setState(
      useSubmissionFilterStore.getInitialState(),
      true,
    );
    signIn();
  });

  it("shows nothing when signed out", () => {
    signOut();
    renderApp(<ProblemSubmissions slug="two-sum" />);

    expect(screen.queryByText("Submissions")).not.toBeInTheDocument();
  });

  it("asks for the chosen owner and order", async () => {
    mockPages();
    const { user } = renderApp(<ProblemSubmissions slug="two-sum" />);
    expect(await screen.findByText("return 1")).toBeVisible();
    expect(lastQuery()).toMatchObject({ mine: "false", oldestFirst: "false" });

    await user.click(screen.getByRole("radio", { name: "My submissions" }));
    await user.click(screen.getByRole("radio", { name: "Oldest" }));

    await waitFor(() =>
      expect(lastQuery()).toMatchObject({ mine: "true", oldestFirst: "true" }),
    );
  });

  it("keeps new submissions from shifting the next page", async () => {
    mockPages();
    const { user } = renderApp(<ProblemSubmissions slug="two-sum" />);
    await user.click(await screen.findByRole("button", { name: "Load more" }));

    expect(await screen.findByText("visitor")).toBeVisible();
    expect(lastQuery()).toMatchObject({
      page: "2",
      timestamp: newest.createdAt,
    });
  });

  it("updates a submission that is still running", async () => {
    let status = "Running";
    mockApi({
      [route]: () => ({
        body: { results: [{ ...newest, status }], page: 1, hasNext: false },
      }),
    });
    renderApp(<ProblemSubmissions slug="two-sum" />);
    expect(await screen.findByText("Running")).toBeVisible();
    status = "Accepted";

    expect(
      await screen.findByText("Accepted", {}, { timeout: 4_000 }),
    ).toBeVisible();
  });

  it("keeps other players' code hidden until the problem is solved", async () => {
    mockApi({
      [route]: ({ url }) =>
        new URL(url).searchParams.get("mine") === "true"
          ? { body: { results: [newest], page: 1, hasNext: false } }
          : { status: 403, body: {} },
    });
    const { user } = renderApp(<ProblemSubmissions slug="two-sum" />);

    expect(
      await screen.findByText(/Solve this problem to see other players/),
    ).toBeVisible();
    await user.click(
      screen.getByRole("button", { name: "Show my submissions" }),
    );

    expect(await screen.findByText("return 1")).toBeVisible();
    expect(screen.getByRole("radio", { name: "My submissions" })).toBeChecked();
  });

  it("unlocks by itself once a submission is accepted", async () => {
    let isSolved = false;
    mockApi({
      [route]: () =>
        isSolved
          ? { body: { results: [newest], page: 1, hasNext: false } }
          : { status: 403, body: {} },
      "GET /api/v1/submissions/submission-1": () => ({
        body: isSolved ? { ...accepted, kind: "Submit" } : submission(),
      }),
    });
    const Judging = () => {
      useQuery({ ...submissionQuery("submission-1"), refetchInterval: 50 });
      return <ProblemSubmissions slug="two-sum" />;
    };
    renderApp(<Judging />);
    await screen.findByText(/Solve this problem to see other players/);
    isSolved = true;

    expect(await screen.findByText("return 1")).toBeVisible();
  });
});
