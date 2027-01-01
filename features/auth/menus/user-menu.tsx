"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { LogOutLink } from "../components/log-out-link";

export function UserMenu() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return <div className="h-8 w-40" aria-hidden />;
  }

  if (user) {
    return (
      <Button asChild>
        <LogOutLink>Log Out</LogOutLink>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Button asChild variant="ghost">
        <a href={links.logIn}>Login</a>
      </Button>
      <Button asChild className="rounded-full">
        <a href={links.signUp}>Get Started</a>
      </Button>
    </div>
  );
}
