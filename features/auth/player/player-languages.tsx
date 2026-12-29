"use client";

import { useQuery } from "@tanstack/react-query";
import { Code } from "lucide-react";
import { myLanguagesQuery } from "@/shared/api/language-queries";
import { Badge } from "@/shared/ui/badge";
import { Skeleton } from "@/shared/ui/skeleton";
import { playerLanguagesQuery } from "../api/player-queries";
import { PlayerSection } from "./player-section";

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

  return (
    <PlayerSection title="Languages" icon={Code}>
      {isError ? (
        <p className="text-muted-foreground">Languages could not be loaded.</p>
      ) : !languages ? (
        <Skeleton className="h-5 w-40" />
      ) : languages.length === 0 ? (
        <p className="text-muted-foreground">No languages yet.</p>
      ) : (
        <ul aria-label="Languages, best first" className="flex flex-wrap gap-2">
          {languages.map(({ slug, name }) => (
            <li key={slug}>
              <Badge variant="secondary">{name}</Badge>
            </li>
          ))}
        </ul>
      )}
    </PlayerSection>
  );
}
