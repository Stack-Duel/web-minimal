"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { Button } from "@/shared/ui/button";
import { links } from "@/shared/links";

export function UserMenu() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return <div className="h-9 w-40" aria-hidden />;
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="hidden max-w-40 truncate text-sm text-muted-foreground sm:block">
          {user.nickname ?? user.name}
        </span>
        <Button asChild variant="outline" size="lg">
          <a href={links.logOut}>Log out</a>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <Button asChild variant="ghost" size="lg" className="px-1.5 sm:px-2.5">
        <a href={links.logIn}>Log in</a>
      </Button>
      <Button asChild size="lg">
        <a href={links.signUp}>Get started</a>
      </Button>
    </div>
  );
}
