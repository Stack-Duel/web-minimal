import { useQuery } from "@tanstack/react-query";
import { Check, X } from "lucide-react";
import type { Schemas } from "@/shared/api/client";
import { SubmissionStatusBadge } from "@/shared/submissions/submission-status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { setupQuery } from "../setup/setup-query";
import { formatTestCase } from "../tests/format-test-case";
import { TestValue } from "./test-value";

type Result = Schemas["SubmissionTestResult"];

type SubmissionResultsProps = {
  slug: string;
  submission: Schemas["SubmissionDetail"];
};

function TestOutput({
  setup,
  output,
}: {
  setup: Schemas["ProblemSetupDetail"];
  output: NonNullable<Result["output"]>;
}) {
  const { input, expected } = formatTestCase(setup, output);

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {input && (
        <TestValue className="sm:col-span-2" label="Input" value={input} />
      )}
      <TestValue label="Expected" value={expected} />
      <TestValue label="Your output" value={output.actualOutput ?? "None"} />
      {output.stdout && (
        <TestValue
          className="sm:col-span-2"
          label="Printed"
          value={output.stdout}
        />
      )}
      {output.stderr && (
        <TestValue
          className="sm:col-span-2"
          label="Errors"
          value={output.stderr}
        />
      )}
    </dl>
  );
}

export function SubmissionResults({
  slug,
  submission: { results, problemSetupId },
}: SubmissionResultsProps) {
  const { data: setup } = useQuery(setupQuery(slug, problemSetupId));
  const firstFailed = results.findIndex(({ status }) => status !== "Accepted");

  return (
    <Tabs defaultValue={String(Math.max(firstFailed, 0))} className="gap-3">
      <div className="overflow-x-auto pb-1">
        <TabsList aria-label="Test results">
          {results.map(({ position, status, output }, index) => {
            const name = output?.name ?? `Hidden ${index + 1}`;
            const isPassed = status === "Accepted";

            return (
              <TabsTrigger
                key={position}
                value={String(index)}
                aria-label={`${name}, ${isPassed ? "passed" : "failed"}`}
              >
                {isPassed ? (
                  <Check className="text-green-600 dark:text-green-400" />
                ) : (
                  <X className="text-destructive" />
                )}
                {name}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>
      {results.map(({ position, status, output }, index) => (
        <TabsContent
          key={position}
          value={String(index)}
          className="flex flex-col gap-3"
        >
          <SubmissionStatusBadge status={status} />
          {output && setup && <TestOutput setup={setup} output={output} />}
          {!output && (
            <p className="text-muted-foreground">
              This test is hidden, so only its result is shown.
            </p>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
