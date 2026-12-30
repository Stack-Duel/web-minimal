import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  addTag,
  goToPage,
  initialListParams,
  removeTag,
  resetFilters,
  selectIsFiltered,
  selectListParams,
  setOrderBy,
  setPageSize,
  setSearchText,
  toggleMatchAllTags,
  toggleTier,
  useProblemListStore,
} from "./problem-list-store";

const params = () => selectListParams(useProblemListStore.getState());

describe("problem list store", () => {
  beforeEach(() => {
    useProblemListStore.setState(useProblemListStore.getInitialState(), true);
  });

  afterEach(() => vi.useRealTimers());

  it("pins the time while paging, and starts again when a filter changes", () => {
    goToPage(3);
    expect(params()).toMatchObject({ page: 3, timestamp: expect.any(String) });
    toggleTier("Easy");

    expect(params()).toMatchObject({
      page: 1,
      timestamp: undefined,
      tiers: ["Easy"],
    });
  });

  it("waits for typing to stop before searching", () => {
    vi.useFakeTimers();
    setSearchText("two");
    setSearchText(" two sum ");
    expect(params().search).toBe("");
    vi.runAllTimers();

    expect(params().search).toBe("two sum");
  });

  it("stops matching all tags once fewer than two are left", () => {
    addTag("arrays");
    addTag("arrays");
    addTag("hashing");
    toggleMatchAllTags();
    removeTag("arrays");

    expect(params()).toMatchObject({ tags: ["hashing"], matchAllTags: false });
  });

  it("keeps the page size when filters are reset", () => {
    setPageSize(50);
    toggleTier("Expert");
    resetFilters();

    expect(params()).toEqual({ ...initialListParams, pageSize: 50 });
  });

  it("removes a difficulty that is picked twice", () => {
    toggleTier("Easy");
    toggleTier("Expert");
    toggleTier("Easy");

    expect(params().tiers).toEqual(["Expert"]);
  });

  it("starts from the first page when the order changes", () => {
    goToPage(3);
    setOrderBy("Oldest");

    expect(params()).toMatchObject({ page: 1, orderBy: "Oldest" });
  });

  it("drops a search that has not started when filters are reset", () => {
    vi.useFakeTimers();
    setSearchText("two");
    resetFilters();
    vi.runAllTimers();

    expect(params().search).toBe("");
    expect(selectIsFiltered(useProblemListStore.getState())).toBe(false);
  });
});
