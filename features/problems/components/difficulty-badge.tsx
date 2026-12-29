import { Badge } from "@/shared/ui/badge";
import type { DifficultyTier } from "../list/problem-list-store";

const tierStyles: Record<DifficultyTier, string> = {
  Beginner:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Intermediate:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Advanced:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  Expert: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export const difficultyTiers = Object.keys(tierStyles) as DifficultyTier[];

export function DifficultyBadge({ tier }: { tier: DifficultyTier }) {
  return (
    <Badge variant="secondary" className={tierStyles[tier]}>
      {tier}
    </Badge>
  );
}
