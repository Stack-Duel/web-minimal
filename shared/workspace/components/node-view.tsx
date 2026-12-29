"use client";

import { Fragment } from "react";
import { useStore } from "zustand";
import { cn } from "@/shared/lib/utils";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/shared/ui/resizable";
import type { Split } from "../state/layout";
import { TabGroupView } from "./tab-group-view";
import { selectNode } from "../state/workspace";
import { useWorkspace } from "../state/workspace-context";

const MIN_PANEL_SIZE = "15%";

const handleStyles = cn(
  "bg-transparent p-1 transition-colors hover:bg-primary/40 data-[separator=active]:bg-primary/60",
  "aria-[orientation=vertical]:-my-2 aria-[orientation=horizontal]:-mx-2 aria-[orientation=horizontal]:w-[calc(100%+1rem)]",
);

function SplitView({ id, split }: { id: string; split: Split }) {
  const { workspace } = useWorkspace();

  return (
    <ResizablePanelGroup
      key={split.children.join()}
      orientation={split.direction}
      defaultLayout={split.sizes}
      onLayoutChanged={(sizes) => workspace.resize(id, sizes)}
    >
      {split.children.map((child, index) => (
        <Fragment key={child}>
          {index > 0 && (
            <ResizableHandle className={handleStyles} />
          )}
          <ResizablePanel id={child} minSize={MIN_PANEL_SIZE}>
            <NodeView id={child} />
          </ResizablePanel>
        </Fragment>
      ))}
    </ResizablePanelGroup>
  );
}

export function NodeView({ id }: { id: string }) {
  const { workspace } = useWorkspace();
  const node = useStore(workspace.store, selectNode(id));

  if (!node) {
    return null;
  }

  return node.type === "split" ? (
    <SplitView id={id} split={node} />
  ) : (
    <TabGroupView id={id} group={node} />
  );
}
