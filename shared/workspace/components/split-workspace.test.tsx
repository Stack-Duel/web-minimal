import type { DndContextProps } from "@dnd-kit/core";
import { act, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getGroup, type Layout } from "../state/layout";
import { createWorkspace } from "../state/workspace";
import { WorkspaceProvider } from "../state/workspace-context";
import { SplitWorkspace } from "./split-workspace";

const dnd = vi.hoisted(() => ({ props: {} as DndContextProps }));

vi.mock("@dnd-kit/core", async (original) => {
  const actual = await original<typeof import("@dnd-kit/core")>();
  return {
    ...actual,
    DndContext: (props: DndContextProps) => {
      dnd.props = props;
      return <actual.DndContext {...props} />;
    },
  };
});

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
    right: { type: "group", tabs: ["tests", "notes"], active: "tests" },
  },
};

const tab = (title: string) => ({ title, icon: null, content: null });

function renderWorkspace() {
  const workspace = createWorkspace({
    name: "test",
    layout,
    compactTabs: ["code", "tests", "notes"],
  });
  const tabs = { code: tab("Code"), tests: tab("Tests"), notes: tab("Notes") };
  render(
    <WorkspaceProvider value={{ workspace, tabs }}>
      <SplitWorkspace />
    </WorkspaceProvider>,
  );
  return workspace;
}

type DragEnd = Parameters<NonNullable<DndContextProps["onDragEnd"]>>[0];

const drop = (over: object | null) =>
  act(() =>
    dnd.props.onDragEnd?.({ active: { id: "notes" }, over } as DragEnd),
  );

type CollisionArguments = Parameters<
  NonNullable<DndContextProps["collisionDetection"]>
>[0];

function targetUnderPointer(...ids: string[]) {
  const rect = {
    left: 0,
    top: 0,
    right: 10,
    bottom: 10,
    width: 10,
    height: 10,
  };
  return dnd.props
    .collisionDetection?.({
      pointerCoordinates: { x: 5, y: 5 },
      droppableContainers: ids.map((id) => ({ id })),
      droppableRects: new Map(ids.map((id) => [id, rect])),
    } as unknown as CollisionArguments)
    .map(({ id }) => id);
}

describe("SplitWorkspace", () => {
  beforeEach(() => {
    dnd.props = {};
  });

  it("moves a dropped tab to the pane under it", () => {
    const workspace = renderWorkspace();
    drop({ data: { current: { type: "tab", groupId: "left", index: 1 } } });

    const { layout: next } = workspace.store.getState();
    expect(getGroup(next, "left")?.tabs).toEqual(["code", "notes"]);
    expect(getGroup(next, "right")?.tabs).toEqual(["tests"]);
  });

  it("leaves the layout alone when a tab is dropped outside", () => {
    const workspace = renderWorkspace();
    drop(null);

    expect(workspace.store.getState().layout).toBe(layout);
  });

  it.each([
    [
      "a tab over its pane",
      ["edge:left:top", "group:left", "tab:code"],
      "tab:code",
    ],
    [
      "a tab bar over the outer edge",
      ["outer:top", "group:left"],
      "group:left",
    ],
    [
      "the outer edge over a pane edge",
      ["edge:left:top", "outer:top"],
      "outer:top",
    ],
  ])("prefers %s", (_case, ids, expected) => {
    renderWorkspace();

    expect(targetUnderPointer(...ids)).toEqual([expected]);
  });

  it("finds no target away from every drop zone", () => {
    renderWorkspace();

    expect(targetUnderPointer()).toEqual([]);
  });
});
