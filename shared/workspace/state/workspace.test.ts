import { describe, expect, it } from "vitest";
import type { Layout } from "./layout";
import { createWorkspace } from "./workspace";

const layout: Layout = {
  root: "main",
  nodes: {
    main: {
      type: "split",
      direction: "horizontal",
      children: ["left", "right"],
      sizes: { left: 50, right: 50 },
    },
    left: { type: "group", tabs: ["code"], active: "code" },
    right: { type: "group", tabs: ["tests", "submission"], active: "tests" },
  },
};

const create = () =>
  createWorkspace({
    name: "test",
    layout,
    compactTabs: ["tests", "code", "submission"],
  });

describe("createWorkspace", () => {
  it("remembers resized panes", () => {
    create().resize("main", { left: 30, right: 70 });

    expect(create().store.getState().layout.nodes.main).toMatchObject({
      sizes: { left: 30, right: 70 },
    });
  });

  it("goes back to the default layout on reset", () => {
    const workspace = create();
    workspace.dropTab("code", { type: "tab", groupId: "right", index: 0 });
    workspace.reset();

    expect(workspace.store.getState().layout).toEqual(layout);
  });

  it("ignores a saved layout with different tabs", () => {
    const saved = { root: "a", nodes: { a: { type: "group", tabs: ["old"] } } };
    localStorage.setItem(
      "test",
      JSON.stringify({ state: { layout: saved }, version: 0 }),
    );

    expect(create().store.getState().layout).toEqual(layout);
  });

  it("opens a tab in both the wide and the phone view", () => {
    const workspace = create();
    workspace.openTab("submission");

    const { compactTab, layout: opened } = workspace.store.getState();
    expect(compactTab).toBe("submission");
    expect(opened.nodes.right).toMatchObject({ active: "submission" });
  });
});
