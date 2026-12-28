import { create } from "zustand";
import type { Schemas } from "@/shared/api/client";

export type DifficultyTier = Schemas["DifficultyTier"];

export type ProblemListParams = {
  page: number;
  pageSize: number;
  search: string;
  tiers: DifficultyTier[];
  tags: string[];
  matchAllTags: boolean;
  orderBy: string;
  timestamp: string | undefined;
};

type ProblemListState = ProblemListParams & { searchText: string };

const SEARCH_DELAY_MS = 250;

export const initialListParams: ProblemListParams = {
  page: 1,
  pageSize: 20,
  search: "",
  tiers: [],
  tags: [],
  matchAllTags: false,
  orderBy: "Newest",
  timestamp: undefined,
};

export const useProblemListStore = create<ProblemListState>()(() => ({
  ...initialListParams,
  searchText: "",
}));

export const selectSearchText = (state: ProblemListState) => state.searchText;
export const selectPageSize = (state: ProblemListState) => state.pageSize;
export const selectOrderBy = (state: ProblemListState) => state.orderBy;
export const selectTags = (state: ProblemListState) => state.tags;
export const selectMatchAllTags = (state: ProblemListState) =>
  state.matchAllTags;
export const selectTierCount = (state: ProblemListState) => state.tiers.length;
export const selectHasTier =
  (tier: DifficultyTier) => (state: ProblemListState) =>
    state.tiers.includes(tier);
export const selectIsFiltered = (state: ProblemListState) =>
  state.searchText !== "" || state.tiers.length > 0 || state.tags.length > 0;
export const selectListParams = ({
  page,
  pageSize,
  search,
  tiers,
  tags,
  matchAllTags,
  orderBy,
  timestamp,
}: ProblemListState): ProblemListParams => ({
  page,
  pageSize,
  search,
  tiers,
  tags,
  matchAllTags,
  orderBy,
  timestamp,
});

const firstPage = { page: 1, timestamp: undefined };

let searchTimer: ReturnType<typeof setTimeout> | undefined;

function applySearch() {
  const { search, searchText } = useProblemListStore.getState();
  const nextSearch = searchText.trim();

  if (nextSearch !== search) {
    useProblemListStore.setState({ search: nextSearch, ...firstPage });
  }
}

export function setSearchText(searchText: string) {
  useProblemListStore.setState({ searchText });
  clearTimeout(searchTimer);
  searchTimer = setTimeout(applySearch, SEARCH_DELAY_MS);
}

export function setOrderBy(orderBy: string) {
  useProblemListStore.setState({ orderBy, ...firstPage });
}

export function toggleTier(tier: DifficultyTier) {
  useProblemListStore.setState(({ tiers }) => ({
    tiers: tiers.includes(tier)
      ? tiers.filter((current) => current !== tier)
      : [...tiers, tier],
    ...firstPage,
  }));
}

export function addTag(tag: string) {
  if (!useProblemListStore.getState().tags.includes(tag)) {
    useProblemListStore.setState(({ tags }) => ({
      tags: [...tags, tag],
      ...firstPage,
    }));
  }
}

export function removeTag(tag: string) {
  useProblemListStore.setState(({ tags, matchAllTags }) => {
    const remaining = tags.filter((current) => current !== tag);
    return {
      tags: remaining,
      matchAllTags: matchAllTags && remaining.length > 1,
      ...firstPage,
    };
  });
}

export function toggleMatchAllTags() {
  useProblemListStore.setState(({ matchAllTags }) => ({
    matchAllTags: !matchAllTags,
    ...firstPage,
  }));
}

export function resetFilters() {
  clearTimeout(searchTimer);
  useProblemListStore.setState({
    searchText: "",
    search: "",
    tiers: [],
    tags: [],
    matchAllTags: false,
    ...firstPage,
  });
}

export function setPageSize(pageSize: number) {
  useProblemListStore.setState({ pageSize, ...firstPage });
}

export function goToPage(page: number) {
  useProblemListStore.setState(({ timestamp }) => ({
    page,
    timestamp: timestamp ?? new Date().toISOString(),
  }));
}
