"use client";

import { createPortal } from "react-dom";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { CompactView } from "./compact-view";
import { SplitWorkspace } from "./split-workspace";
import type { Workspace } from "../state/workspace";
import { WorkspaceProvider, type WorkspaceTab } from "../state/workspace-context";

type WorkspaceViewProps = {
  workspace: Workspace;
  tabs: Record<string, WorkspaceTab>;
};

export function WorkspaceView({ workspace, tabs }: WorkspaceViewProps) {
  const isMobile = useIsMobile();

  return (
    <WorkspaceProvider value={{ workspace, tabs }}>
      {isMobile ? <CompactView /> : <SplitWorkspace />}
      {Object.entries(tabs).map(([id, { content }]) =>
        createPortal(content, workspace.getHost(id).element, id),
      )}
    </WorkspaceProvider>
  );
}
