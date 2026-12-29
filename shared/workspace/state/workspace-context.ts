"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { Workspace } from "./workspace";

export type WorkspaceTab = {
  title: string;
  compactTitle?: string;
  icon: ReactNode;
  content: ReactNode;
};

type WorkspaceContextValue = {
  workspace: Workspace;
  tabs: Record<string, WorkspaceTab>;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export const WorkspaceProvider = WorkspaceContext.Provider;

export function useWorkspace() {
  const value = useContext(WorkspaceContext);

  if (!value) {
    throw new Error("useWorkspace must be used inside a WorkspaceView.");
  }

  return value;
}
