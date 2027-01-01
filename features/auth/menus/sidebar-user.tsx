"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import { ChevronsUpDown, LogOut, Settings, User, UserPen } from "lucide-react";
import Link from "next/link";
import { links } from "@/shared/links";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/shared/ui/sidebar";
import { Skeleton } from "@/shared/ui/skeleton";
import { JoinCard } from "../components/join-card";
import { LogOutLink } from "../components/log-out-link";
import { myProfileQuery } from "../api/profile-queries";

export function SidebarUser() {
  const { user, isLoading } = useUser();
  const { isMobile } = useSidebar();
  const { data: profile } = useQuery({
    ...myProfileQuery,
    enabled: Boolean(user),
  });

  if (isLoading) {
    return (
      <div className="flex h-12 items-center gap-2 p-2" aria-hidden>
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 w-24" />
      </div>
    );
  }

  if (!user) {
    return <JoinCard />;
  }

  const name = profile?.username ?? user.nickname ?? user.name ?? "User";
  const identity = (
    <>
      <Avatar>
        <AvatarImage src={profile?.imageUrl ?? user.picture} alt="" />
        <AvatarFallback>{name[0].toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className="flex-1 truncate text-left text-sm font-medium">
        {name}
      </span>
    </>
  );

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              {identity}
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="flex items-center gap-2 text-foreground">
              {identity}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {profile !== undefined && !profile?.isSetupComplete && (
              <DropdownMenuItem asChild>
                <Link href="/welcome">
                  <UserPen />
                  Finish setting up
                </Link>
              </DropdownMenuItem>
            )}
            {profile && (
              <DropdownMenuItem asChild>
                <Link href={links.profile(profile.username)}>
                  <User />
                  Profile
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link href="/settings">
                <Settings />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <LogOutLink>
                <LogOut />
                Log Out
              </LogOutLink>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
