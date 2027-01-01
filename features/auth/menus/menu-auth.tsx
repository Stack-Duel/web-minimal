"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { Button } from "@/shared/ui/button";
import { LogOutLink } from "../components/log-out-link";
import { JoinCard } from "../components/join-card";

export function MenuAuth() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return null;
  }

  if (user) {
    return (
      <Button asChild>
        <LogOutLink>Log Out</LogOutLink>
      </Button>
    );
  }

  return <JoinCard />;
}
