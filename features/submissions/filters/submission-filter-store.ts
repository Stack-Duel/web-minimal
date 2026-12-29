import { create } from "zustand";

export type SubmissionOwner = "everyone" | "me";
export type SubmissionOrder = "newest" | "oldest";

export type SubmissionFilters = {
  owner: SubmissionOwner;
  order: SubmissionOrder;
};

export const useSubmissionFilterStore = create<SubmissionFilters>()(() => ({
  owner: "everyone",
  order: "newest",
}));

export const selectOwner = (state: SubmissionFilters) => state.owner;
export const selectOrder = (state: SubmissionFilters) => state.order;

export function setOwner(owner: SubmissionOwner) {
  useSubmissionFilterStore.setState({ owner });
}

export function setOrder(order: SubmissionOrder) {
  useSubmissionFilterStore.setState({ order });
}
