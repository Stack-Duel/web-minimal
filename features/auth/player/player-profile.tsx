"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import { Lock, Swords } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty";
import { LoadError } from "@/shared/ui/load-error";
import { playerQuery } from "../api/player-queries";
import { myProfileQuery } from "../api/profile-queries";
import { PlayerActivity } from "./player-activity";
import { PlayerHeader } from "./player-header";
import { PlayerSection } from "./player-section";
import { PlayerSkeleton } from "./player-skeleton";

export function PlayerProfile({ username }: { username: string }) {
  const { user, isLoading } = useUser();
  const me = useQuery({ ...myProfileQuery, enabled: Boolean(user) });
  const { data: player, isError, refetch } = useQuery(playerQuery(username));
  const isCheckingMe = isLoading || (Boolean(user) && me.isPending);

  if (player === null) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Player not found</EmptyTitle>
          <EmptyDescription>
            They may have changed their username, or the link may be wrong.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (!player && isError) {
    return (
      <LoadError
        message="This profile could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (!player || isCheckingMe) {
    return <PlayerSkeleton />;
  }

  const mine = me.data?.username === player.username ? me.data : null;
  const isMe = mine !== null;
  const canSeeDetails = isMe || !player.isPrivate;

  return (
    <div className="flex flex-col gap-4">
      <PlayerHeader player={mine ?? player} isMe={isMe} />
      {canSeeDetails ? (
        <div className="grid items-start gap-4 @3xl:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-4 @3xl:col-span-8">
            <PlayerActivity username={player.username} isMe={isMe} />
          </div>
          <div className="@3xl:order-first @3xl:col-span-4">
            <PlayerSection title="Game modes" icon={Swords}>
              <p className="text-muted-foreground">No completed games yet.</p>
            </PlayerSection>
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-10 text-muted-foreground">
            <Lock className="size-6" />
            <p>This profile is private.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
