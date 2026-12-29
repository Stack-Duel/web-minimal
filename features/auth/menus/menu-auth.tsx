"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { JoinCard } from "../components/join-card";

export function MenuAuth() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return null;
  }

  if (user) {
    return (
      <Button asChild>
        <a href={links.logOut}>Log Out</a>
      </Button>
    );
  }

  return <JoinCard />;
}
