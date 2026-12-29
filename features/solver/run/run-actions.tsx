"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { Lock } from "lucide-react";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { ShortcutTooltip } from "../components/shortcut-tooltip";

export type RunMode = "run" | "submit";

const actions = [
  { mode: "run", label: "Run", variant: "secondary" },
  { mode: "submit", label: "Submit", variant: "default" },
] as const;

type RunActionsProps = {
  slug: string;
  onRun: (mode: RunMode) => void;
};

export function RunActions({ slug, onRun }: RunActionsProps) {
  const { user, isLoading } = useUser();

  if (!user && !isLoading) {
    return actions.map(({ mode, label, variant }) => (
      <Button key={mode} asChild variant={variant} className="w-24">
        <a
          href={links.logInTo(links.solveProblem(slug))}
          aria-label={`Log in to ${label.toLowerCase()}`}
        >
          <Lock />
          {label}
        </a>
      </Button>
    ));
  }

  return actions.map(({ mode, label, variant }) => {
    const button = (
      <Button
        key={mode}
        variant={variant}
        disabled={isLoading}
        className="w-24"
        onClick={() => onRun(mode)}
      >
        {label}
      </Button>
    );

    return mode === "submit" ? (
      <ShortcutTooltip key={mode} keys={["Ctrl", "Enter"]}>
        {button}
      </ShortcutTooltip>
    ) : (
      button
    );
  });
}
