"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import {
  useFormatForAria,
  useFormatForDisplay,
  useHotkey,
} from "@tanstack/react-hotkeys";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { Kbd } from "@/shared/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import type { SubmissionKind } from "./submission-queries";

type RunActionsProps = {
  slug: string;
  canRun: boolean;
  onRun: (kind: SubmissionKind) => void;
};

type RunButtonProps = {
  kind: SubmissionKind;
  hotkey: "Mod+Enter" | "Mod+K";
  variant: "default" | "secondary";
  isEnabled: boolean;
  onRun: (kind: SubmissionKind) => void;
};

function RunButton({
  kind,
  hotkey,
  variant,
  isEnabled,
  onRun,
}: RunButtonProps) {
  const formatForAria = useFormatForAria();
  const formatForDisplay = useFormatForDisplay();
  const runIfEnabled = () => {
    if (isEnabled) {
      onRun(kind);
    }
  };
  useHotkey(hotkey, runIfEnabled, {
    capture: true,
    preventDefault: true,
    requireReset: true,
    stopPropagation: true,
  });

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          aria-keyshortcuts={formatForAria(hotkey)}
          disabled={!isEnabled}
          variant={variant}
          size="lg"
          className="px-4"
          onClick={() => onRun(kind)}
        >
          {kind}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <Kbd>{formatForDisplay(hotkey)}</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}

export function RunActions({ slug, canRun, onRun }: RunActionsProps) {
  const { user, isLoading } = useUser();

  if (!user && !isLoading) {
    const returnTo = encodeURIComponent(links.solveProblem(slug));

    return (
      <Button asChild size="lg" className="px-4">
        <a href={`${links.logIn}?returnTo=${returnTo}`}>Log in to run code</a>
      </Button>
    );
  }

  const isEnabled = Boolean(user) && canRun;

  return (
    <>
      <RunButton
        kind="Run"
        hotkey="Mod+Enter"
        variant="secondary"
        isEnabled={isEnabled}
        onRun={onRun}
      />
      <RunButton
        kind="Submit"
        hotkey="Mod+K"
        variant="default"
        isEnabled={isEnabled}
        onRun={onRun}
      />
    </>
  );
}
