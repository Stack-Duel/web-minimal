import type { Schemas } from "@/shared/api/client";

type Result = Schemas["SubmissionTestResult"];

export const submission = (
  changes: Partial<Schemas["SubmissionDetail"]> = {},
): Schemas["SubmissionDetail"] => ({
  id: "submission-1",
  problemSetupId: "javascript-26",
  kind: "Run",
  status: "Queued",
  compileOutput: null,
  passedCount: 0,
  testCount: 2,
  runtimeMs: null,
  memoryKb: null,
  createdAt: "2027-01-01T00:00:00Z",
  completedAt: null,
  results: [],
  ...changes,
});

const passed: Result = {
  position: 0,
  status: "Accepted",
  runtimeMs: 12,
  memoryKb: 2048,
  output: {
    name: "Example 1",
    input: [[2, 7, 11, 15], 9],
    expectedOutput: [0, 1],
    actualOutput: "[0,1]",
    stdout: "checking pairs",
    stderr: null,
  },
};

const failedHidden: Result = {
  ...passed,
  position: 1,
  status: "WrongAnswer",
  output: null,
};

const finished = {
  completedAt: "2027-01-01T00:00:02Z",
  runtimeMs: 12,
  memoryKb: 2048,
};

export const accepted = submission({
  ...finished,
  status: "Accepted",
  passedCount: 1,
  testCount: 1,
  results: [passed],
});

export const wrongAnswer = submission({
  ...finished,
  status: "WrongAnswer",
  passedCount: 1,
  results: [passed, failedHidden],
});
