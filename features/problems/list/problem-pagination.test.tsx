import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { goToPage, useProblemListStore } from "./problem-list-store";
import { ProblemPagination } from "./problem-pagination";

const button = (name: string) => screen.getByRole("button", { name });

describe("ProblemPagination", () => {
  beforeEach(() => {
    useProblemListStore.setState(useProblemListStore.getInitialState(), true);
  });

  it.each([
    ["Go to first page", 1],
    ["Go to previous page", 2],
    ["Go to next page", 4],
    ["Go to last page", 5],
  ])("%s", async (name, page) => {
    const user = userEvent.setup();
    render(<ProblemPagination page={3} totalPages={5} isUpdating={false} />);
    await user.click(button(name));

    expect(useProblemListStore.getState().page).toBe(page);
  });

  it("cannot go back from the first page", () => {
    render(<ProblemPagination page={1} totalPages={5} isUpdating={false} />);

    expect(button("Go to first page")).toBeDisabled();
    expect(button("Go to previous page")).toBeDisabled();
    expect(button("Go to next page")).toBeEnabled();
  });

  it("counts an empty list as one page", () => {
    render(<ProblemPagination page={1} totalPages={0} isUpdating={false} />);

    expect(screen.getByText("Page 1 of 1")).toBeVisible();
    expect(button("Go to last page")).toBeDisabled();
  });

  it("cannot change page while one is loading", () => {
    render(<ProblemPagination page={3} totalPages={5} isUpdating />);

    expect(button("Go to previous page")).toBeDisabled();
    expect(button("Go to next page")).toBeDisabled();
  });

  it("starts from the first page when the page size changes", async () => {
    goToPage(3);
    const user = userEvent.setup();
    render(<ProblemPagination page={3} totalPages={5} isUpdating={false} />);
    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "50" }));

    expect(useProblemListStore.getState()).toMatchObject({
      page: 1,
      pageSize: 50,
    });
  });
});
