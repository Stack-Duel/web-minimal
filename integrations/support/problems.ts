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

const setupSummary = (
  language: string,
  languageName: string,
  languageVersion: string,
): Schemas["ProblemSetupSummary"] => ({
  id: `${language}-${languageVersion}`,
  language,
  languageName,
  languageVersion,
});

export const twoSumSetups = [
  setupSummary("java", "Java", "25"),
  setupSummary("java", "Java", "21"),
  setupSummary("javascript", "JavaScript", "26"),
  setupSummary("python", "Python", "3.15"),
  setupSummary("python", "Python", "3.14"),
];

export const setupRoute = (id: string) =>
  `GET /api/v1/problems/two-sum/setups/${id}`;

export const twoSumSetup: Schemas["ProblemSetupDetail"] = {
  id: "javascript-26",
  language: "javascript",
  languageVersion: "26",
  versionNumber: 1,
  starterCode: "function twoSum(nums, target) {}",
  testType: "Function",
  entryPoint: "twoSum",
  providedCode: null,
  signature: {
    types: [],
    parameters: [
      { name: "nums", type: "integer[]" },
      { name: "target", type: "integer" },
    ],
    returnType: "integer[]",
    methods: null,
  },
  sampleTestCases: [
    { name: "Example 1", input: [[2, 7, 11, 15], 9], expectedOutput: [0, 1] },
  ],
};
