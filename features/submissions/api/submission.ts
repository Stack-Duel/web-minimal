export type SubmissionStatus =
  | "Queued"
  | "Running"
  | "Accepted"
  | "WrongAnswer"
  | "TimeLimitExceeded"
  | "MemoryLimitExceeded"
  | "RuntimeError"
  | "CompileError";

export type Submission = {
  id: string;
  username: string;
  status: SubmissionStatus;
  language: string;
  code: string;
  runtimeMs: number | null;
  memoryKb: number | null;
  createdAt: string;
};

export type SubmissionPage = {
  results: Submission[];
  page: number;
  hasNext: boolean;
};
