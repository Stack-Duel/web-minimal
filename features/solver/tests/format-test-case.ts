import type { Schemas } from "@/shared/api/client";

type Call = { method: string; arguments: unknown[] };
type ClassInput = { arguments: unknown[]; calls: Call[] };

const formatCall = (name: string | null, values: unknown[]) =>
  `${name}(${values.map((value) => JSON.stringify(value)).join(", ")})`;

export function formatTestCase(
  { testType, entryPoint, signature }: Schemas["ProblemSetupDetail"],
  { input, expectedOutput }: Schemas["SampleTestCase"],
) {
  if (testType === "Stdio") {
    return { input: String(input), expected: String(expectedOutput) };
  }

  const expected = JSON.stringify(expectedOutput);

  if (testType === "Class") {
    const { arguments: values, calls } = input as ClassInput;
    return {
      input: [
        formatCall(entryPoint, values),
        ...calls.map((call) => formatCall(call.method, call.arguments)),
      ].join("\n"),
      expected,
    };
  }

  const names = signature?.parameters.map(({ name }) => name) ?? [];
  return {
    input: (input as unknown[])
      .map((value, index) => `${names[index]} = ${JSON.stringify(value)}`)
      .join("\n"),
    expected,
  };
}
