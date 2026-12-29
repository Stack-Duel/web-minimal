import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";
import {
  activateTab,
  type DropTarget,
  dropTab,
  type Layout,
  layoutTabs,
  resizeSplit,
} from "./layout";
import { createTabHost, type TabHost } from "./tab-host";

type WorkspaceState = {
  layout: Layout;
  compactTab: string;
};

type WorkspaceOptions = {
  name: string;
  layout: Layout;
  compactTabs: string[];
};

function hasSameTabs(saved: Layout, expected: Layout) {
  const savedTabs = layoutTabs(saved);
  const expectedTabs = layoutTabs(expected);
  return (
    savedTabs.length === expectedTabs.length &&
    expectedTabs.every((tab) => savedTabs.includes(tab))
  );
}

export type Workspace = ReturnType<typeof createWorkspace>;

export function createWorkspace({
  name,
  layout: defaultLayout,
  compactTabs,
}: WorkspaceOptions) {
  const hosts = new Map<string, TabHost>();
  const store = createStore<WorkspaceState>()(
    persist(
      () => ({ layout: defaultLayout, compactTab: compactTabs[0] }),
      {
        name,
        partialize: ({ layout }) => ({ layout }),
        merge: (saved, current) => {
          const layout = (saved as Partial<WorkspaceState> | undefined)?.layout;
          return layout && hasSameTabs(layout, defaultLayout)
            ? { ...current, layout }
            : current;
        },
      },
    ),
  );

  const updateLayout = (update: (layout: Layout) => Layout) =>
    store.setState(({ layout }) => ({ layout: update(layout) }));

  return {
    store,
    compactTabs,
    getHost(tab: string) {
      const host = hosts.get(tab) ?? createTabHost();
      hosts.set(tab, host);
      return host;
    },
    openTab(tab: string) {
      store.setState(({ layout }) => ({
        layout: activateTab(layout, tab),
        compactTab: tab,
      }));
    },
    dropTab(tab: string, target: DropTarget) {
      updateLayout((layout) => dropTab(layout, tab, target));
    },
    resize(splitId: string, sizes: Record<string, number>) {
      updateLayout((layout) => resizeSplit(layout, splitId, sizes));
    },
    reset() {
      updateLayout(() => defaultLayout);
    },
  };
}

export const selectRoot = (state: WorkspaceState) => state.layout.root;
export const selectCompactTab = (state: WorkspaceState) => state.compactTab;
export const selectNode = (id: string) => (state: WorkspaceState) =>
  state.layout.nodes[id];
