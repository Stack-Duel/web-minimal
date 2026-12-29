import type { Schemas } from "@/shared/api/client";

const MAX_LENGTH = 160;
const MAX_TAGS = 3;

export function problemDescription({
  title,
  difficultyTier,
  tags,
}: Pick<Schemas["ProblemDetail"], "title" | "difficultyTier" | "tags">) {
  const base = `Solve "${title}" (${difficultyTier}) on Stack Duel, an online competitive coding platform.`;
  const topics = tags.slice(0, MAX_TAGS).join(", ");
  const withTopics = `${base} Topics: ${topics}.`;

  return topics && withTopics.length <= MAX_LENGTH ? withTopics : base;
}
