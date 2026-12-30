import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SubmissionStatusBadge } from "./submission-status-badge";

describe("SubmissionStatusBadge", () => {
  it.each([
    ["Queued", "Queued", "secondary"],
    ["Running", "Running", "secondary"],
    ["Accepted", "Accepted", "secondary"],
    ["WrongAnswer", "Wrong answer", "destructive"],
    ["TimeLimitExceeded", "Time limit exceeded", "destructive"],
    ["MemoryLimitExceeded", "Memory limit exceeded", "destructive"],
    ["RuntimeError", "Runtime error", "destructive"],
    ["CompileError", "Compile error", "destructive"],
  ] as const)("shows %s as %s in the %s style", (status, label, variant) => {
    render(<SubmissionStatusBadge status={status} />);

    expect(screen.getByText(label)).toHaveAttribute("data-variant", variant);
  });
});
