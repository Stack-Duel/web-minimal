"use client";

import { useId } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Field, FieldLabel, FieldLegend, FieldSet } from "@/shared/ui/field";
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group";
import {
  selectOrder,
  selectOwner,
  setOrder,
  setOwner,
  type SubmissionOrder,
  type SubmissionOwner,
  useSubmissionFilterStore,
} from "./submission-filter-store";

const owners: { value: SubmissionOwner; label: string }[] = [
  { value: "everyone", label: "Everyone" },
  { value: "me", label: "My submissions" },
];

const orders: { value: SubmissionOrder; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

type RadioFieldProps<T extends string> = {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

function RadioField<T extends string>({
  legend,
  options,
  value,
  onChange,
}: RadioFieldProps<T>) {
  const id = useId();

  return (
    <FieldSet>
      <FieldLegend variant="label">{legend}</FieldLegend>
      <RadioGroup
        aria-label={legend}
        value={value}
        onValueChange={(next) => onChange(next as T)}
      >
        {options.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem value={option.value} id={`${id}-${option.value}`} />
            <FieldLabel
              htmlFor={`${id}-${option.value}`}
              className="font-normal"
            >
              {option.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}

export function SubmissionFilters() {
  const owner = useSubmissionFilterStore(selectOwner);
  const order = useSubmissionFilterStore(selectOrder);

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>
          <h2>Filter submissions</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <RadioField
          legend="Show"
          options={owners}
          value={owner}
          onChange={setOwner}
        />
        <RadioField
          legend="Sort by"
          options={orders}
          value={order}
          onChange={setOrder}
        />
      </CardContent>
    </Card>
  );
}
