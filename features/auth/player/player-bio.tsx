"use client";

import { useState } from "react";
import { cn } from "cn";
import { Button } from "@/shared/ui/button";

export function PlayerBio({ bio }: { bio: string | null }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCut, setIsCut] = useState(false);

  function watchHeight(text: HTMLParagraphElement) {
    const observer = new ResizeObserver(() => {
      if (text.dataset.expanded === "false") {
        setIsCut(text.scrollHeight > text.clientHeight);
      }
    });
    observer.observe(text);
    return () => observer.disconnect();
  }

  if (!bio) {
    return <p className="text-sm text-muted-foreground">No bio yet.</p>;
  }

  return (
    <div className="max-w-[72ch] text-sm">
      <p
        ref={watchHeight}
        data-expanded={isExpanded}
        className={cn(
          "break-words whitespace-pre-line",
          !isExpanded && "line-clamp-3",
        )}
      >
        {bio}
      </p>
      {isCut && (
        <Button
          variant="link"
          size="sm"
          aria-expanded={isExpanded}
          className="h-6 px-0 text-foreground underline"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "Show less" : "Show more"}
        </Button>
      )}
    </div>
  );
}
