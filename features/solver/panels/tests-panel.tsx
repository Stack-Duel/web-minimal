"use client";

import { useQuery } from "@tanstack/react-query";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import type { EditableSetup } from "../setup/select-setup";
import { setupQuery } from "../setup/setup-query";
import { formatTestCase } from "../tests/format-test-case";
import { PanelMessage } from "./panel-message";

function TestValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="rounded-md bg-muted px-3 py-2 font-mono text-sm break-words whitespace-pre-wrap">
        {value}
      </dd>
    </div>
  );
}

type TestsPanelProps = {
  slug: string;
  setup: EditableSetup;
};

export function TestsPanel({ slug, setup }: TestsPanelProps) {
  const { data, isError, refetch } = useQuery(setupQuery(slug, setup.id));

  if (isError) {
    return (
      <LoadError
        message="The example tests could not be loaded"
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return <Skeleton className="h-full rounded-none" />;
  }

  if (data.sampleTestCases.length === 0) {
    return <PanelMessage>This problem has no example tests.</PanelMessage>;
  }

  return (
    <ul className="flex flex-col gap-6 p-4">
      {data.sampleTestCases.map((testCase, index) => {
        const { input, expected } = formatTestCase(data, testCase);

        return (
          <li key={index} className="flex flex-col gap-2">
            <h2 className="text-sm font-medium">{testCase.name}</h2>
            <dl className="flex flex-col gap-2">
              {input && <TestValue label="Input" value={input} />}
              <TestValue label="Expected" value={expected} />
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
