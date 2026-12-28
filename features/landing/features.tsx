import Image from "next/image";
import competitiveGames from "@/public/demo/competitive-games-demo.png";
import leaderboards from "@/public/demo/leaderboards-demo.png";
import { WobbleCard } from "./wobble-card";

const titleClassName =
  "text-left text-xl font-semibold text-balance text-white md:text-2xl";
const textClassName = "mt-3 text-left text-base text-neutral-300";
const imageClassName =
  "absolute hidden rounded-t-lg object-cover object-right ring-1 ring-white/10 sm:block";

export function Features() {
  return (
    <section className="border-t py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col gap-2 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Built to compete</h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Everything you need to compete and improve your coding skills.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <WobbleCard className="min-h-64 bg-pink-600 lg:col-span-2 dark:bg-pink-800">
            <div className="max-w-sm">
              <h3 className={titleClassName}>Leaderboards</h3>
              <p className={textClassName}>
                Every match is ranked and judged instantly, so you always know
                where you stand against other developers.
              </p>
            </div>
            <Image
              src={leaderboards}
              alt="Stack Duel leaderboard showing a list of players and their scores"
              sizes="380px"
              className={`${imageClassName} -right-4 -bottom-16 aspect-[1274/864] w-95`}
            />
          </WobbleCard>
          <WobbleCard className="min-h-64 bg-indigo-600 dark:bg-indigo-900">
            <h3 className={titleClassName}>Multiple languages</h3>
            <p className={textClassName}>
              Solve problems in the programming language you already know.
            </p>
          </WobbleCard>
          <WobbleCard className="min-h-64 bg-blue-600 lg:col-span-3 dark:bg-blue-900">
            <div className="max-w-sm">
              <h3 className={titleClassName}>Competitive games</h3>
              <p className={textClassName}>
                Battle head-to-head, join a free-for-all lobby, or race solo
                against the clock.
              </p>
            </div>
            <Image
              src={competitiveGames}
              alt="Stack Duel dashboard showing a live coding duel"
              sizes="440px"
              className={`${imageClassName} right-10 -bottom-8 aspect-[1645/1008] w-110`}
            />
          </WobbleCard>
        </div>
      </div>
    </section>
  );
}
