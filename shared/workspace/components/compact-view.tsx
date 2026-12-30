"use client";

import { useStore } from "zustand";
import { Tabs, TabsList } from "@/shared/ui/tabs";
import { TabPanel } from "./tab-panel";
import { selectCompactTab } from "../state/workspace";
import { useWorkspace } from "../state/workspace-context";
import { WorkspaceTabButton } from "./workspace-tab-button";

export function CompactView() {
  const { workspace, tabs } = useWorkspace();
  const active = useStore(workspace.store, selectCompactTab);

  return (
    <Tabs
      value={active}
      onValueChange={workspace.openTab}
      className="h-full gap-0 overflow-hidden rounded-lg border bg-sidebar"
    >
      <div className="shrink-0 overflow-x-auto border-b px-2 py-1">
        <TabsList className="h-auto! gap-1 bg-transparent p-0">
          {workspace.compactTabs.map((tab) => (
            <WorkspaceTabButton
              key={tab}
              tab={tab}
              icon={tabs[tab].icon}
              isHighlighted={tab === active}
              className="h-7 text-sm"
            >
              {tabs[tab].compactTitle ?? tabs[tab].title}
            </WorkspaceTabButton>
          ))}
        </TabsList>
      </div>
      <TabPanel tab={active} />
    </Tabs>
  );
}
