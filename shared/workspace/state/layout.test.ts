import { describe, expect, it } from "vitest";
import {
  activateTab,
  dropTab,
  findGroupId,
  getGroup,
  groupIds,
  type Layout,
  layoutTabs,
  resizeSplit,
  type Split,
} from "./layout";

const layout: Layout = {
  root: "main",
  nodes: {
    main: {
      type: "split",
      direction: "horizontal",
      children: ["editor", "side"],
      sizes: { editor: 60, side: 40 },
    },
    editor: { type: "group", tabs: ["code"], active: "code" },
    side: {
      type: "split",
      direction: "vertical",
      children: ["problem", "execution"],
      sizes: { problem: 55, execution: 45 },
    },
    problem: { type: "group", tabs: ["description"], active: "description" },
    execution: { type: "group", tabs: ["tests", "submission"], active: "tests" },
  },
};

const split = (current: Layout, id: string) => current.nodes[id] as Split;
const total = ({ sizes }: Split) =>
  Object.values(sizes).reduce((sum, size) => sum + size, 0);

describe("resizeSplit", () => {
  it("resizes only the split that was dragged", () => {
    const next = resizeSplit(layout, "main", { editor: 30, side: 70 });

    expect(split(next, "main").sizes).toEqual({ editor: 30, side: 70 });
    expect(next.nodes.side).toBe(layout.nodes.side);
  });

  it("keeps both sizes when a corner drag resizes two splits", () => {
    const sideways = resizeSplit(layout, "main", { editor: 30, side: 70 });
    const next = resizeSplit(sideways, "side", { problem: 20, execution: 80 });

    expect(split(next, "main").sizes).toEqual({ editor: 30, side: 70 });
    expect(split(next, "side").sizes).toEqual({ problem: 20, execution: 80 });
  });

  it.each([
    ["a pane", "editor"],
    ["an unknown id", "missing"],
  ])("ignores %s", (_case, id) => {
    expect(resizeSplit(layout, id, {})).toBe(layout);
  });
});

describe("dropTab", () => {
  it("reorders tabs in the same pane", () => {
    const next = dropTab(layout, "submission", {
      type: "tab",
      groupId: "execution",
      index: 0,
    });

    expect(getGroup(next, "execution")?.tabs).toEqual(["submission", "tests"]);
  });

  it("moves a tab into another pane and selects it", () => {
    const next = dropTab(layout, "tests", {
      type: "tab",
      groupId: "problem",
      index: 0,
    });

    expect(getGroup(next, "problem")).toMatchObject({
      tabs: ["tests", "description"],
      active: "tests",
    });
    expect(getGroup(next, "execution")).toMatchObject({
      tabs: ["submission"],
      active: "submission",
    });
  });

  it("removes a pane when its last tab leaves", () => {
    const next = dropTab(layout, "code", {
      type: "tab",
      groupId: "problem",
      index: 1,
    });

    expect(next.root).toBe("side");
    expect(groupIds(next)).toEqual(["problem", "execution"]);
  });

  it("gives the space of a removed pane to the ones left", () => {
    const three = dropTab(layout, "submission", {
      type: "edge",
      nodeId: "problem",
      edge: "bottom",
    });
    const next = dropTab(three, "tests", {
      type: "tab",
      groupId: "problem",
      index: 0,
    });

    expect(split(next, "side").children).toHaveLength(2);
    expect(total(split(next, "side"))).toBeCloseTo(100);
  });

  it("adds a pane beside others that run the same way", () => {
    const next = dropTab(layout, "submission", {
      type: "edge",
      nodeId: "problem",
      edge: "bottom",
    });
    const added = findGroupId(next, "submission");

    expect(split(next, "side").children).toEqual([
      "problem",
      added,
      "execution",
    ]);
    expect(total(split(next, "side"))).toBeCloseTo(100);
  });

  it("splits a pane in two when dropped across its direction", () => {
    const next = dropTab(layout, "submission", {
      type: "edge",
      nodeId: "editor",
      edge: "top",
    });
    const wrapper = split(next, split(next, "main").children[0]);

    expect(wrapper).toMatchObject({ type: "split", direction: "vertical" });
    expect(wrapper.children).toEqual([
      findGroupId(next, "submission"),
      "editor",
    ]);
    expect(total(split(next, "main"))).toBeCloseTo(100);
  });

  it("adds a full-width pane at the outer edge", () => {
    const next = dropTab(layout, "tests", { type: "outer", edge: "bottom" });

    expect(split(next, next.root)).toMatchObject({
      direction: "vertical",
      children: ["main", findGroupId(next, "tests")],
    });
  });

  it("does nothing when a lone tab is dropped on its own pane", () => {
    expect(
      dropTab(layout, "code", {
        type: "edge",
        nodeId: "editor",
        edge: "left",
      }),
    ).toBe(layout);
  });

  it("does nothing for a tab that does not exist", () => {
    const target = { type: "tab", groupId: "problem", index: 0 } as const;

    expect(dropTab(layout, "missing", target)).toBe(layout);
  });

  it("never loses a tab", () => {
    const next = (["left", "right", "top", "bottom"] as const).reduce(
      (current, edge, index) =>
        dropTab(current, layoutTabs(layout)[index], { type: "outer", edge }),
      layout,
    );

    expect(layoutTabs(next).toSorted()).toEqual(layoutTabs(layout).toSorted());
  });
});

describe("activateTab", () => {
  it("selects a tab in its pane", () => {
    const next = activateTab(layout, "submission");

    expect(getGroup(next, "execution")?.active).toBe("submission");
  });

  it("changes nothing when the tab is already selected", () => {
    expect(activateTab(layout, "tests")).toBe(layout);
  });
});
