"use client";

import { useDndContext, useDroppable } from "@dnd-kit/core";
import { cn } from "@/shared/lib/utils";
import type { DropTarget, Edge } from "../state/layout";

const edges: Edge[] = ["left", "right", "top", "bottom"];

const areaStyles = {
  pane: {
    left: "inset-y-0 left-0 w-1/4",
    right: "inset-y-0 right-0 w-1/4",
    top: "inset-x-1/4 top-0 h-1/2",
    bottom: "inset-x-1/4 bottom-0 h-1/2",
  },
  outer: {
    left: "inset-y-0 left-0 w-3",
    right: "inset-y-0 right-0 w-3",
    top: "inset-x-0 top-0 h-3",
    bottom: "inset-x-0 bottom-0 h-3",
  },
} satisfies Record<string, Record<Edge, string>>;

const previewStyles: Record<Edge, string> = {
  left: "inset-y-0 left-0 w-1/2",
  right: "inset-y-0 right-0 w-1/2",
  top: "inset-x-0 top-0 h-1/2",
  bottom: "inset-x-0 bottom-0 h-1/2",
};

type EdgeZoneProps = {
  id: string;
  area: keyof typeof areaStyles;
  edge: Edge;
  target: DropTarget;
};

function EdgeZone({ id, area, edge, target }: EdgeZoneProps) {
  const { setNodeRef, isOver } = useDroppable({ id, data: target });

  return (
    <>
      <div
        ref={setNodeRef}
        data-drop-zone={id}
        className={cn("absolute", areaStyles[area][edge])}
      />
      {isOver && (
        <div
          className={cn(
            "absolute border-2 border-primary/60 bg-primary/20",
            previewStyles[edge],
          )}
        />
      )}
    </>
  );
}

export function PaneDropZones({ nodeId }: { nodeId: string }) {
  const { active } = useDndContext();

  return active ? (
    <div className="pointer-events-none absolute inset-0 z-10">
      {edges.map((edge) => (
        <EdgeZone
          key={edge}
          id={`edge:${nodeId}:${edge}`}
          area="pane"
          edge={edge}
          target={{ type: "edge", nodeId, edge }}
        />
      ))}
    </div>
  ) : null;
}

export function OuterDropZones() {
  const { active } = useDndContext();

  return active ? (
    <div className="pointer-events-none absolute inset-0 z-20">
      {edges.map((edge) => (
        <EdgeZone
          key={edge}
          id={`outer:${edge}`}
          area="outer"
          edge={edge}
          target={{ type: "outer", edge }}
        />
      ))}
    </div>
  ) : null;
}
