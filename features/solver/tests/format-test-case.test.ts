import { describe, expect, it } from "vitest";
import type { Schemas } from "@/shared/api/client";
import { formatTestCase } from "./format-test-case";

const setup: Schemas["ProblemSetupDetail"] = {
  id: "00000000-0000-4000-8000-000000000001",
  language: "python",
  languageVersion: "3.15",
  versionNumber: 1,
  starterCode: "",
  testType: "Function",
  entryPoint: "two_sum",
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
  sampleTestCases: [],
};

describe("formatTestCase", () => {
  it.each([
    [
      "names the arguments of a function",
      setup,
      { input: [[2, 7], 9], expectedOutput: [0, 1] },
      { input: "nums = [2,7]\ntarget = 9", expected: "[0,1]" },
    ],
    [
      "has no input for a function without parameters",
      setup,
      { input: [], expectedOutput: "Hello" },
      { input: "", expected: '"Hello"' },
    ],
    [
      "lists the calls made on a class",
      { ...setup, testType: "Class", entryPoint: "Cache" } as const,
      {
        input: {
          arguments: [2],
          calls: [
            { method: "put", arguments: [1, "a"] },
            { method: "get", arguments: [1] },
          ],
        },
        expectedOutput: [null, "a"],
      },
      { input: 'Cache(2)\nput(1, "a")\nget(1)', expected: '[null,"a"]' },
    ],
    [
      "shows standard input and output as plain text",
      { ...setup, testType: "Stdio", entryPoint: null, signature: null } as const,
      { input: "2 3\n", expectedOutput: "5\n" },
      { input: "2 3\n", expected: "5\n" },
    ],
  ])("%s", (_name, detail, testCase, formatted) => {
    expect(formatTestCase(detail, { name: "Case", ...testCase })).toEqual(
      formatted,
    );
  });
});
