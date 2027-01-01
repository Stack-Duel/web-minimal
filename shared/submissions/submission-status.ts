import type { Schemas } from "@/shared/api/client";

export type SubmissionStatus = Schemas["SubmissionStatus"];

export const isFinished = (status: SubmissionStatus) =>
  status !== "Queued" && status !== "Running";
