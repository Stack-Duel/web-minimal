import type { Schemas } from "@/shared/api/client";

export const twoSum: Schemas["ProblemListItem"] = {
  id: "00000000-0000-4000-8000-000000000001",
  slug: "two-sum",
  title: "Two Sum",
  difficulty: 200,
  difficultyTier: "Easy",
  versionNumber: 1,
  tags: ["arrays", "hashing"],
};

export const helloWorld: Schemas["ProblemListItem"] = {
  id: "00000000-0000-4000-8000-000000000002",
  slug: "hello-world",
  title: "Hello World",
  difficulty: 50,
  difficultyTier: "Beginner",
  versionNumber: 1,
  tags: ["strings"],
};

export const problemPage = (
  results: Schemas["ProblemListItem"][],
  page: Partial<Schemas["PageResultOfProblemListItem"]> = {},
) => ({
  results,
  total: results.length,
  page: 1,
  size: 20,
  totalPages: 1,
  hasPrevious: false,
  hasNext: false,
  ...page,
});
