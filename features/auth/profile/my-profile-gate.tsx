"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import { type MyProfile, myProfileQuery } from "../api/profile-queries";
import { JoinCard } from "../components/join-card";

type MyProfileGateProps = {
  children: (profile: MyProfile | null) => ReactNode;
};

export function MyProfileGate({ children }: MyProfileGateProps) {
  const { user, isLoading } = useUser();
  const {
    data: profile,
    isError,
    refetch,
  } = useQuery({ ...myProfileQuery, enabled: Boolean(user) });

  if (!isLoading && !user) {
    return <JoinCard />;
  }

  if (profile !== undefined) {
    return children(profile);
  }

  if (isError) {
    return (
      <LoadError
        message="Your profile could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div role="status" aria-label="Loading your profile">
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}
