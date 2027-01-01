import {
  infiniteQueryOptions,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TooltipProvider } from "@/shared/ui/tooltip";
import type { Submission, SubmissionPage } from "../api/submission";
import { SubmissionList } from "./submission-list";

const fetchPage = vi.hoisted(() =>
  vi.fn<(page: number) => Promise<SubmissionPage>>(),
);

vi.mock("../api/submission-queries", () => ({
  isLocked: () => false,
  submissionsQuery: (slug: string) =>
    infiniteQueryOptions({
      queryKey: ["submissions", slug],
      queryFn: ({ pageParam }) => fetchPage(pageParam),
      initialPageParam: 1,
      getNextPageParam: ({ page, hasNext }: SubmissionPage) =>
        hasNext ? Number(page) + 1 : undefined,
    }),
}));

const accepted: Submission = {
  id: "1",
  username: "dylan",
  status: "Accepted",
  language: "Python",
  languageVersion: "3.14",
  sourceCode: "return 1",
  runtimeMs: 12,
  memoryKb: 2048,
  createdAt: "2026-01-15T12:00:00Z",
};

const broken: Submission = {
  ...accepted,
  id: "2",
  username: "visitor",
  status: "CompileError",
  runtimeMs: null,
  memoryKb: null,
};

const pageOf = (
  results: Submission[],
  page = 1,
  hasNext = false,
): SubmissionPage => ({
  results,
  page,
  hasNext,
  hasPrevious: page > 1,
  size: 10,
  total: 2,
  totalPages: 1,
});

function renderList() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <TooltipProvider>
        <SubmissionList slug="two-sum" />
      </TooltipProvider>
    </QueryClientProvider>,
  );
  return userEvent.setup();
}

describe("SubmissionList", () => {
  beforeEach(() => {
    fetchPage.mockReset();
  });

  it("shows who submitted, the code and how it ran", async () => {
    fetchPage.mockResolvedValue(pageOf([accepted]));
    renderList();

    expect(await screen.findByText("dylan")).toBeVisible();
    expect(screen.getByText("return 1")).toBeVisible();
    expect(screen.getByText("Python 3.14")).toBeVisible();
    expect(screen.getByText("12 ms")).toBeVisible();
    expect(screen.getByText("2048 KB")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Load more" }),
    ).not.toBeInTheDocument();
  });

  it("shows N/A for a submission that never ran", async () => {
    fetchPage.mockResolvedValue(pageOf([broken]));
    renderList();

    expect(await screen.findAllByText("N/A")).toHaveLength(2);
  });

  it("adds the next page below the first", async () => {
    fetchPage
      .mockResolvedValueOnce(pageOf([accepted], 1, true))
      .mockResolvedValueOnce(pageOf([broken], 2));
    const user = renderList();
    await user.click(await screen.findByRole("button", { name: "Load more" }));

    expect(await screen.findByText("visitor")).toBeVisible();
    expect(screen.getByText("dylan")).toBeVisible();
    expect(fetchPage).toHaveBeenLastCalledWith(2);
    expect(
      screen.queryByRole("button", { name: "Load more" }),
    ).not.toBeInTheDocument();
  });

  it("offers a retry when submissions fail to load", async () => {
    fetchPage.mockRejectedValueOnce(new Error("offline"));
    fetchPage.mockResolvedValueOnce(pageOf([]));
    const user = renderList();
    await user.click(await screen.findByRole("button", { name: "Try again" }));

    expect(await screen.findByText("No submissions yet.")).toBeVisible();
  });
});
