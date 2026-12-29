import { Lock, Pencil } from "lucide-react";
import Link from "next/link";
import type { Schemas } from "@/shared/api/client";
import { formatDate } from "@/shared/lib/format-date";
import { links } from "@/shared/links";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { PlayerBio } from "./player-bio";
import { PlayerLanguages } from "./player-languages";

type PlayerHeaderProps = {
  player: Schemas["PublicUserProfile"];
  isMe: boolean;
};

export function PlayerHeader({ player, isMe }: PlayerHeaderProps) {
  const { username, bio, imageUrl, isPrivate, createdAt } = player;

  return (
    <header className="-mx-2 md:-mx-4">
      <div className="h-28 bg-stripes @3xl:h-37" />
      <div className="flex flex-col gap-4 px-4 @3xl:px-5">
        <div className="-mt-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 @3xl:-mt-10">
          <div className="flex min-w-0 items-end gap-3.5">
            <Avatar className="size-18 ring-4 ring-background @3xl:size-22">
              <AvatarImage src={imageUrl ?? undefined} alt="" />
              <AvatarFallback className="text-2xl font-semibold text-foreground">
                {username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-xl font-semibold @3xl:text-2xl">
                  {username}
                </h1>
                {isPrivate && (
                  <Badge variant="secondary">
                    <Lock />
                    Private
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Member since {formatDate(createdAt)}
              </p>
            </div>
          </div>
          {isMe && (
            <Button asChild variant="outline" size="sm">
              <Link href={links.profileSettings}>
                <Pencil />
                Edit profile
              </Link>
            </Button>
          )}
        </div>
        {(isMe || !isPrivate) && (
          <>
            <PlayerLanguages username={username} isMe={isMe} />
            <PlayerBio bio={bio} />
          </>
        )}
      </div>
    </header>
  );
}
