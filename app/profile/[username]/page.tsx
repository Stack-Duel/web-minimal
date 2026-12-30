import type { Metadata } from "next";
import { Suspense } from "react";
import { PlayerProfile } from "@/features/auth/player/player-profile";
import { PlayerSkeleton } from "@/features/auth/player/player-skeleton";
import { PageHeader } from "@/shared/layout/page-header";
import { links } from "@/shared/links";
import { Skeleton } from "@/shared/ui/skeleton";

type ProfilePageProps = PageProps<"/profile/[username]">;

const readUsername = async (params: ProfilePageProps["params"]) =>
  decodeURIComponent((await params).username);

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const username = await readUsername(params);

  return {
    title: `${username}'s profile`,
    description: `See ${username}'s languages, games and submissions on Stack Duel.`,
    alternates: { canonical: links.profile(username) },
  };
}

async function Username({ params }: Pick<ProfilePageProps, "params">) {
  return readUsername(params);
}

async function Profile({ params }: Pick<ProfilePageProps, "params">) {
  return <PlayerProfile username={await readUsername(params)} />;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  return (
    <>
      <PageHeader
        current={
          <Suspense fallback={<Skeleton className="h-4 w-32" />}>
            <Username params={params} />
          </Suspense>
        }
      />
      <main className="@container px-2 pb-2 md:px-4 md:pb-4">
        <Suspense fallback={<PlayerSkeleton />}>
          <Profile params={params} />
        </Suspense>
      </main>
    </>
  );
}
