"use client";

import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Columns2, Ellipsis, Rows2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Tabs, TabsList } from "@/shared/ui/tabs";
import { PaneDropZones } from "./drop-zone";
import type { DropTarget, Edge, TabGroup } from "../state/layout";
import { TabPanel } from "./tab-panel";
import { useWorkspace } from "../state/workspace-context";
import { WorkspaceTabButton } from "./workspace-tab-button";

type DraggableTabProps = {
  tab: string;
  groupId: string;
  index: number;
  isHighlighted: boolean;
};

function DraggableTab({
  tab,
  groupId,
  index,
  isHighlighted,
}: DraggableTabProps) {
  const { title, icon } = useWorkspace().tabs[tab];
  const target: DropTarget = { type: "tab", groupId, index };
  const { setNodeRef: setDragRef, listeners, isDragging } = useDraggable({
    id: tab,
  });
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `tab:${tab}`,
    data: target,
  });

  return (
    <div ref={setDropRef} className="relative flex h-full">
      {isOver && !isDragging && (
        <div className="absolute inset-y-1 -left-0.5 w-0.5 rounded-full bg-primary" />
      )}
      <WorkspaceTabButton
        ref={setDragRef}
        tab={tab}
        icon={icon}
        isHighlighted={isHighlighted}
        className={cn("cursor-grab", isDragging && "opacity-50")}
        {...listeners}
      >
        {title}
      </WorkspaceTabButton>
    </div>
  );
}

function GroupMenu({ id, group }: { id: string; group: TabGroup }) {
  const { workspace, tabs } = useWorkspace();
  const canSplit = group.tabs.length > 1;
  const split = (edge: Edge) =>
    workspace.dropTab(group.active, { type: "edge", nodeId: id, edge });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-xs"
          className="text-muted-foreground"
          aria-label={`Split options for ${tabs[group.active].title}`}
        >
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem
          disabled={!canSplit}
          onSelect={() => split("right")}
        >
          <Columns2 />
          Split right
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={!canSplit}
          onSelect={() => split("bottom")}
        >
          <Rows2 />
          Split down
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function TabGroupView({ id, group }: { id: string; group: TabGroup }) {
  const { workspace } = useWorkspace();
  const target: DropTarget = {
    type: "tab",
    groupId: id,
    index: group.tabs.length,
  };
  const { setNodeRef, isOver } = useDroppable({
    id: `group:${id}`,
    data: target,
  });

  return (
    <Tabs
      value={group.active}
      onValueChange={workspace.openTab}
      className="h-full gap-0 overflow-hidden rounded-lg border bg-sidebar"
    >
      <div
        ref={setNodeRef}
        className={cn(
          "flex shrink-0 items-center gap-1 h-7 border-b px-0.5",
          isOver && "bg-primary/10",
        )}
      >
        <div className="min-w-0 flex-1 overflow-x-auto">
          <TabsList className="h-auto! gap-0.5 bg-transparent p-0">
            {group.tabs.map((tab, index) => (
              <DraggableTab
                key={tab}
                tab={tab}
                groupId={id}
                index={index}
                isHighlighted={group.tabs.length > 1 && tab === group.active}
              />
            ))}
          </TabsList>
        </div>
        <GroupMenu id={id} group={group} />
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col">
        <TabPanel tab={group.active} />
        <PaneDropZones nodeId={id} />
      </div>
    </Tabs>
  );
}
