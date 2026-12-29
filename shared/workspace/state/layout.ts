export type Direction = "horizontal" | "vertical";
export type Edge = "left" | "right" | "top" | "bottom";

export type TabGroup = {
  type: "group";
  tabs: string[];
  active: string;
};

export type Split = {
  type: "split";
  direction: Direction;
  children: string[];
  sizes: Record<string, number>;
};

export type Layout = {
  root: string;
  nodes: Record<string, TabGroup | Split>;
};

export type DropTarget =
  | { type: "tab"; groupId: string; index: number }
  | { type: "edge"; nodeId: string; edge: Edge }
  | { type: "outer"; edge: Edge };

const newId = () => crypto.randomUUID();

const directionOf = (edge: Edge): Direction =>
  edge === "left" || edge === "right" ? "horizontal" : "vertical";

const isLeading = (edge: Edge) => edge === "left" || edge === "top";

const evenSizes = (children: string[]) =>
  Object.fromEntries(children.map((id) => [id, 100 / children.length]));

function omit<T>(record: Record<string, T>, key: string) {
  const { [key]: removed, ...rest } = record;
  return { removed, rest };
}

export function getGroup(layout: Layout, id: string) {
  const node = layout.nodes[id];
  return node?.type === "group" ? node : undefined;
}

export function groupIds(layout: Layout, id = layout.root): string[] {
  const node = layout.nodes[id];
  return node.type === "group"
    ? [id]
    : node.children.flatMap((child) => groupIds(layout, child));
}

export function findGroupId(layout: Layout, tab: string) {
  return groupIds(layout).find((id) =>
    getGroup(layout, id)?.tabs.includes(tab),
  );
}

export const layoutTabs = (layout: Layout) =>
  groupIds(layout).flatMap((id) => getGroup(layout, id)?.tabs ?? []);

function findParentId(layout: Layout, childId: string) {
  return Object.keys(layout.nodes).find((id) => {
    const node = layout.nodes[id];
    return node.type === "split" && node.children.includes(childId);
  });
}

function replaceChild(layout: Layout, oldId: string, nextId: string): Layout {
  const parentId = findParentId(layout, oldId);
  const parent = parentId && layout.nodes[parentId];

  if (!parentId || !parent || parent.type !== "split") {
    return { ...layout, root: nextId };
  }

  const { removed: size, rest: sizes } = omit(parent.sizes, oldId);
  return {
    ...layout,
    nodes: {
      ...layout.nodes,
      [parentId]: {
        ...parent,
        children: parent.children.map((id) => (id === oldId ? nextId : id)),
        sizes: { ...sizes, [nextId]: size },
      },
    },
  };
}

function removeNode(layout: Layout, id: string): Layout {
  const parentId = findParentId(layout, id);
  const parent = parentId && layout.nodes[parentId];

  if (!parentId || !parent || parent.type !== "split") {
    return layout;
  }

  const children = parent.children.filter((child) => child !== id);
  const nodes = omit(layout.nodes, id).rest;

  if (children.length === 1) {
    const collapsed = replaceChild({ ...layout, nodes }, parentId, children[0]);
    return { ...collapsed, nodes: omit(collapsed.nodes, parentId).rest };
  }

  const total = children.reduce((sum, child) => sum + parent.sizes[child], 0);
  const sizes = Object.fromEntries(
    children.map((child) => [child, (parent.sizes[child] / total) * 100]),
  );
  return {
    ...layout,
    nodes: { ...nodes, [parentId]: { ...parent, children, sizes } },
  };
}

function removeTab(layout: Layout, tab: string): Layout {
  const id = findGroupId(layout, tab);
  const group = id && getGroup(layout, id);

  if (!id || !group) {
    return layout;
  }

  const tabs = group.tabs.filter((current) => current !== tab);

  if (tabs.length === 0) {
    return removeNode(layout, id);
  }

  const index = Math.min(group.tabs.indexOf(tab), tabs.length - 1);
  const active = group.active === tab ? tabs[index] : group.active;
  return {
    ...layout,
    nodes: { ...layout.nodes, [id]: { ...group, tabs, active } },
  };
}

function insertTab(
  layout: Layout,
  tab: string,
  groupId: string,
  index: number,
): Layout {
  const source = findGroupId(layout, tab);
  const target = getGroup(layout, groupId);

  if (!source || !target) {
    return layout;
  }

  const base = source === groupId ? layout : removeTab(layout, tab);
  const others = target.tabs.filter((current) => current !== tab);
  const from = target.tabs.indexOf(tab);
  const at = from !== -1 && from < index ? index - 1 : index;
  return {
    ...base,
    nodes: {
      ...base.nodes,
      [groupId]: {
        ...target,
        tabs: [...others.slice(0, at), tab, ...others.slice(at)],
        active: tab,
      },
    },
  };
}

function insertGroup(
  layout: Layout,
  tab: string,
  targetId: string,
  edge: Edge,
): Layout {
  const direction = directionOf(edge);
  const groupId = newId();
  const group: TabGroup = { type: "group", tabs: [tab], active: tab };
  const nodes = { ...layout.nodes, [groupId]: group };
  const target = layout.nodes[targetId];
  const parentId = findParentId(layout, targetId);
  const parent = parentId ? layout.nodes[parentId] : undefined;

  const addTo = (splitId: string, split: Split, at: number): Layout => {
    const children = split.children.toSpliced(at, 0, groupId);
    const share = 100 / children.length;
    const sizes = Object.fromEntries(
      split.children.map((id) => [id, split.sizes[id] * (1 - share / 100)]),
    );
    return {
      ...layout,
      nodes: {
        ...nodes,
        [splitId]: { ...split, children, sizes: { ...sizes, [groupId]: share } },
      },
    };
  };

  if (target.type === "split" && target.direction === direction) {
    return addTo(targetId, target, isLeading(edge) ? 0 : target.children.length);
  }

  if (parentId && parent?.type === "split" && parent.direction === direction) {
    const at = parent.children.indexOf(targetId);
    return addTo(parentId, parent, isLeading(edge) ? at : at + 1);
  }

  const splitId = newId();
  const children = isLeading(edge)
    ? [groupId, targetId]
    : [targetId, groupId];
  const wrapped = replaceChild({ ...layout, nodes }, targetId, splitId);
  return {
    ...wrapped,
    nodes: {
      ...wrapped.nodes,
      [splitId]: {
        type: "split",
        direction,
        children,
        sizes: evenSizes(children),
      },
    },
  };
}

export function dropTab(
  layout: Layout,
  tab: string,
  target: DropTarget,
): Layout {
  if (target.type === "tab") {
    return insertTab(layout, tab, target.groupId, target.index);
  }

  const sourceId = findGroupId(layout, tab);
  const isAlone = sourceId && getGroup(layout, sourceId)?.tabs.length === 1;
  const targetId = target.type === "edge" ? target.nodeId : layout.root;

  if (!sourceId || (isAlone && targetId === sourceId)) {
    return layout;
  }

  const without = removeTab(layout, tab);
  return insertGroup(
    without,
    tab,
    target.type === "outer" ? without.root : targetId,
    target.edge,
  );
}

export function activateTab(layout: Layout, tab: string): Layout {
  const id = findGroupId(layout, tab);
  const group = id && getGroup(layout, id);

  if (!id || !group || group.active === tab) {
    return layout;
  }

  return {
    ...layout,
    nodes: { ...layout.nodes, [id]: { ...group, active: tab } },
  };
}

export function resizeSplit(
  layout: Layout,
  id: string,
  sizes: Record<string, number>,
): Layout {
  const split = layout.nodes[id];

  if (split?.type !== "split") {
    return layout;
  }

  return {
    ...layout,
    nodes: { ...layout.nodes, [id]: { ...split, sizes } },
  };
}
