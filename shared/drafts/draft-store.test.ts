import { beforeEach, describe, expect, it } from "vitest";
import {
  claimDrafts,
  clearDrafts,
  type DraftOwner,
  getDraft,
  setDraft,
  useDraftStore,
} from "./draft-store";

describe("drafts", () => {
  beforeEach(() => {
    useDraftStore.setState(useDraftStore.getInitialState(), true);
  });

  it("keeps a separate draft for each problem and language", () => {
    setDraft("two-sum", "python", "pass");

    expect(getDraft("two-sum", "python")).toBe("pass");
    expect(getDraft("two-sum", "java")).toBe("");
    expect(getDraft("hello-world", "python")).toBe("");
  });

  it.each<[string, DraftOwner, DraftOwner, string]>([
    ["keeps them for the same player", "ann", "ann", "pass"],
    ["keeps them when a visitor signs in", null, "ann", "pass"],
    ["clears them for another player", "ann", "bob", ""],
    ["clears them once signed out", "ann", null, ""],
  ])("%s", (_case, writer, reader, expected) => {
    claimDrafts(writer);
    setDraft("two-sum", "python", "pass");
    claimDrafts(reader);

    expect(getDraft("two-sum", "python")).toBe(expected);
  });

  it("removes cleared code from the browser", () => {
    setDraft("two-sum", "python", "pass");
    expect(localStorage.getItem("stackduel-drafts")).toContain("pass");
    clearDrafts();

    expect(localStorage.getItem("stackduel-drafts")).not.toContain("pass");
  });
});
