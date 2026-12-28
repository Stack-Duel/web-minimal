import { create } from "zustand";
import type { Schemas } from "@/shared/api/client";

export type DifficultyTier = Schemas["DifficultyTier"];

export type ProblemListState = {
  page: number;
  search: string;
  tiers: DifficultyTier[];
  orderBy: string;
  timestamp: string | undefined;
};

export const initialProblemListState: ProblemListState = {
  page: 1,
  search: "",
  tiers: [],
  orderBy: "Newest",
  timestamp: undefined,
};

export const useProblemListStore = create<ProblemListState>()(
  () => initialProblemListState,
);

export const selectSearch = (state: ProblemListState) => state.search;
export const selectOrderBy = (state: ProblemListState) => state.orderBy;
export const selectHasTier =
  (tier: DifficultyTier) => (state: ProblemListState) =>
    state.tiers.includes(tier);
export const selectListParams = ({
  page,
  search,
  tiers,
  orderBy,
  timestamp,
}: ProblemListState) => ({ page, search, tiers, orderBy, timestamp });

const firstPage = { page: 1, timestamp: undefined };

export function setSearch(search: string) {
  useProblemListStore.setState({ search, ...firstPage });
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

export function changePage(offset: 1 | -1) {
  useProblemListStore.setState(({ page, timestamp }) => ({
    page: Math.max(1, page + offset),
    timestamp: timestamp ?? new Date().toISOString(),
  }));
}
