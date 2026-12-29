"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";

type WorkspaceTabButtonProps = ComponentProps<"button"> & {
  tab: string;
  icon: ReactNode;
  isHighlighted: boolean;
};

export function WorkspaceTabButton({
  tab,
  icon,
  isHighlighted,
  className,
  children,
  ...props
}: WorkspaceTabButtonProps) {
  return (
    <TabsPrimitive.Trigger asChild value={tab}>
      <Button
        variant={isHighlighted ? "secondary" : "ghost"}
        className={cn(
          "h-7 px-3 py-1",
          isHighlighted ? "text-foreground" : "text-muted-foreground",
          className,
        )}
        {...props}
      >
        {icon}
        {children}
      </Button>
    </TabsPrimitive.Trigger>
  );
}
