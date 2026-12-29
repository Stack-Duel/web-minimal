import { Lock, Pencil } from "lucide-react";
import Link from "next/link";
import type { Schemas } from "@/shared/api/client";
import { formatDate } from "@/shared/lib/format-date";
import { links } from "@/shared/links";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card, CardContent } from "@/shared/ui/card";

type PlayerCardProps = {
  player: Schemas["PublicUserProfile"];
  isMe: boolean;
};

export function PlayerCard({ player, isMe }: PlayerCardProps) {
  const { username, bio, imageUrl, isPrivate, createdAt } = player;

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 py-2">
        <div className="flex items-center gap-3">
          <Avatar className="size-14">
            <AvatarImage src={imageUrl ?? undefined} alt="" />
            <AvatarFallback className="text-lg">
              {username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-lg font-semibold">{username}</h1>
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
        {(isMe || !isPrivate) && (
          <p className="break-words whitespace-pre-line">
            {bio || "No bio yet."}
          </p>
        )}
        {isMe && (
          <Button asChild variant="outline" size="sm">
            <Link href={links.profileSettings}>
              <Pencil />
              Edit profile
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
