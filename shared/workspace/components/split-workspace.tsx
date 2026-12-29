"use client";

import {
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useDndContext,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { useStore } from "zustand";
import { OuterDropZones } from "./drop-zone";
import type { DropTarget } from "../state/layout";
import { NodeView } from "./node-view";
import { selectRoot } from "../state/workspace";
import { useWorkspace } from "../state/workspace-context";

const dropPriority = ["tab:", "group:", "outer:", "edge:"];

const findDropTarget: CollisionDetection = (args) => {
  const hits = pointerWithin(args);
  const prefix = dropPriority.find((current) =>
    hits.some(({ id }) => String(id).startsWith(current)),
  );
  return prefix
    ? hits.filter(({ id }) => String(id).startsWith(prefix)).slice(0, 1)
    : [];
};

function DragPreview() {
  const { tabs } = useWorkspace();
  const { active } = useDndContext();
  const tab = active && tabs[active.id];

  return (
    <DragOverlay dropAnimation={null}>
      {tab && (
        <div className="flex h-7 w-fit items-center gap-1.5 rounded-md border bg-secondary px-3 text-sm font-medium text-secondary-foreground shadow-lg [&_svg]:size-4">
          {tab.icon}
          {tab.title}
        </div>
      )}
    </DragOverlay>
  );
}

export function SplitWorkspace() {
  const { workspace } = useWorkspace();
  const root = useStore(workspace.store, selectRoot);
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    }),
  );

  function moveTab({ active, over }: DragEndEvent) {
    if (over) {
      workspace.dropTab(
        String(active.id),
        over.data.current as DropTarget,
      );
    }
  }

  return (
    <DndContext
      id="workspace"
      sensors={sensors}
      collisionDetection={findDropTarget}
      onDragEnd={moveTab}
    >
      <div className="relative h-full">
        <NodeView id={root} />
        <OuterDropZones />
      </div>
      <DragPreview />
    </DndContext>
  );
}
