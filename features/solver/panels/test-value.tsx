type TestValueProps = {
  label: string;
  value: string;
};

export function TestValue({ label, value }: TestValueProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="rounded-md bg-muted px-3 py-2 font-mono text-sm break-words whitespace-pre-wrap">
        {value}
      </dd>
    </div>
  );
}
