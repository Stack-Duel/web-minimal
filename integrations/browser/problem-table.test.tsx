import { screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useProblemListStore } from "@/features/problems/list/problem-list-store";
import { ProblemSearch } from "@/features/problems/list/problem-search";
import { ProblemTable } from "@/features/problems/list/problem-table";
import { ProblemToolbar } from "@/features/problems/list/problem-toolbar";
import { mockApi, requestsTo } from "../support/fake-api";
import { helloWorld, problemPage, twoSum } from "../support/problems";
import { renderApp } from "../support/render-app";

const route = "GET /api/v1/problems";
const lastQuery = () =>
  new URL(requestsTo(route).at(-1)?.url ?? "").searchParams;

const renderTable = () =>
  renderApp(
    <>
      <ProblemSearch />
      <ProblemToolbar />
      <ProblemTable />
    </>,
  );

describe("ProblemTable", () => {
  beforeEach(() => {
    useProblemListStore.setState(useProblemListStore.getInitialState(), true);
  });

  it("links each problem to its solve page", async () => {
    mockApi({ [route]: () => ({ body: problemPage([twoSum, helloWorld]) }) });
    renderTable();

    expect(
      await screen.findByRole("link", { name: "Two Sum" }),
    ).toHaveAttribute("href", "/problems/two-sum/solve");
    expect(screen.getByRole("link", { name: "Hello World" })).toBeVisible();
  });

  it("filters by search, difficulty and tag, then resets", async () => {
    mockApi({ [route]: () => ({ body: problemPage([twoSum]) }) });
    const { user } = renderTable();

    await user.type(await screen.findByRole("searchbox"), "two");
    await waitFor(() => expect(lastQuery().get("search")).toBe("two"));

    await user.click(screen.getAllByRole("button", { name: "Difficulty" })[0]);
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Easy" }));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(lastQuery().getAll("tier")).toEqual(["Easy"]));

    await user.click(
      screen.getByRole("button", { name: "Filter by tag arrays" }),
    );
    await waitFor(() => expect(lastQuery().getAll("tags")).toEqual(["arrays"]));

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(
      screen.queryByRole("button", { name: "Remove tag arrays" }),
    ).not.toBeInTheDocument();
  });

  it("sorts from the column heading", async () => {
    mockApi({ [route]: () => ({ body: problemPage([twoSum]) }) });
    const { user } = renderTable();
    await screen.findByRole("link", { name: "Two Sum" });

    await user.click(screen.getByRole("button", { name: "Title" }));

    await waitFor(() =>
      expect(lastQuery().get("orderBy")).toBe("TitleAscending"),
    );
    expect(screen.getByRole("columnheader", { name: "Title" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
  });

  it("moves between pages", async () => {
    mockApi({
      [route]: ({ url }) => {
        const page = Number(new URL(url).searchParams.get("page"));
        return {
          body: problemPage([page === 1 ? twoSum : helloWorld], {
            page,
            totalPages: 2,
          }),
        };
      },
    });
    const { user } = renderTable();
    const next = await screen.findByRole("button", { name: "Go to next page" });
    await user.click(next);

    expect(await screen.findByText("Page 2 of 2")).toBeVisible();
    expect(screen.getByRole("link", { name: "Hello World" })).toBeVisible();
    expect(next).toBeDisabled();
  });

  it("says when nothing matches", async () => {
    mockApi({ [route]: () => ({ body: problemPage([]) }) });
    renderTable();

    expect(
      await screen.findByText("No problems match these filters."),
    ).toBeVisible();
  });

  it("offers a retry when problems fail to load", async () => {
    mockApi({ [route]: () => ({ status: 503, body: {} }) });
    const { user } = renderTable();
    const retry = await screen.findByRole("button", { name: "Try again" });
    mockApi({ [route]: () => ({ body: problemPage([twoSum]) }) });
    await user.click(retry);

    const table = await screen.findByRole("table");
    expect(await within(table).findByText("Two Sum")).toBeVisible();
  });
});
