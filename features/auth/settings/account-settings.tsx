"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Skeleton } from "@/shared/ui/skeleton";
import { JoinCard } from "../components/join-card";
import { LogOutLink } from "../components/log-out-link";

export function AccountSettings() {
  const { user, isLoading } = useUser();

  if (isLoading) {
    return (
      <div role="status" aria-label="Loading your account">
        <Skeleton className="h-40 rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return <JoinCard />;
  }

  const name = user.name ?? user.nickname ?? "User";

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>Account</h1>
        </CardTitle>
        <CardDescription>
          This information comes from your login provider and can&apos;t be
          edited here.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <Avatar className="size-12">
          <AvatarImage src={user.picture} alt="" />
          <AvatarFallback>{name[0].toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-medium">{name}</p>
          <p className="truncate text-muted-foreground">{user.email}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline">
          <LogOutLink>
            <LogOut />
            Log Out
          </LogOutLink>
        </Button>
      </CardFooter>
    </Card>
  );
}
