import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DraftOwner = string | null;

type DraftState = {
  owner: DraftOwner;
  drafts: Record<string, string>;
};

export const useDraftStore = create<DraftState>()(
  persist((): DraftState => ({ owner: null, drafts: {} }), {
    name: "stackduel-drafts",
  }),
);

const draftKey = (slug: string, language: string) => `${slug}:${language}`;

export const getDraft = (slug: string, language: string) =>
  useDraftStore.getState().drafts[draftKey(slug, language)] ?? "";

export function setDraft(slug: string, language: string, code: string) {
  useDraftStore.setState(({ drafts }) => ({
    drafts: { ...drafts, [draftKey(slug, language)]: code },
  }));
}

export function clearDrafts() {
  useDraftStore.setState({ drafts: {} });
}

export function claimDrafts(owner: DraftOwner) {
  const previous = useDraftStore.getState().owner;

  if (previous === owner) {
    return;
  }

  if (previous !== null) {
    clearDrafts();
  }

  useDraftStore.setState({ owner });
}
