"use client";

import { useCallback } from "react";
import { TabsContent } from "@/shared/ui/tabs";
import { useWorkspace } from "../state/workspace-context";

export function TabPanel({ tab }: { tab: string }) {
  const { workspace } = useWorkspace();
  const attachHost = useCallback(
    (element: HTMLDivElement) => workspace.getHost(tab).mount(element),
    [workspace, tab],
  );

  return (
    <TabsContent
      key={tab}
      ref={attachHost}
      value={tab}
      tabIndex={-1}
      className="min-h-0 overflow-hidden"
    />
  );
}
