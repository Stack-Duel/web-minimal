"use client";

import { useQuery } from "@tanstack/react-query";
import { myLanguagesQuery } from "@/shared/api/language-queries";
import { Badge } from "@/shared/ui/badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { playerLanguagesQuery } from "../api/player-queries";
import { languageColor } from "./language-colors";

type PlayerLanguagesProps = {
  username: string;
  isMe: boolean;
};

export function PlayerLanguages({ username, isMe }: PlayerLanguagesProps) {
  const mine = useQuery({ ...myLanguagesQuery, enabled: isMe });
  const theirs = useQuery({
    ...playerLanguagesQuery(username),
    enabled: !isMe,
  });
  const { data: languages, isError } = isMe ? mine : theirs;

  if (isError) {
    return (
      <p className="text-sm text-muted-foreground">
        Languages could not be loaded.
      </p>
    );
  }

  if (!languages) {
    return <Skeleton className="h-6 w-40" />;
  }

  if (languages.length === 0) {
    return <p className="text-sm text-muted-foreground">No languages yet.</p>;
  }

  return (
    <ul aria-label="Languages, best first" className="flex flex-wrap gap-1.5">
      {languages.map(({ slug, name }) => (
        <li key={slug}>
          <Badge variant="outline" className="h-6 gap-1.5 bg-card">
            <span
              className="size-2 rounded-[2px]"
              style={{ backgroundColor: languageColor(slug) }}
            />
            {name}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
