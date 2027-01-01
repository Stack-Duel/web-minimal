import { isFinished, type SubmissionStatus } from "./submission-status";

const CHECK_MS = 3_000;

export const submissionsKey = ["submissions"];

export const checkUntilFinished = (
  submissions: { status: SubmissionStatus }[] = [],
) =>
  submissions.some(({ status }) => !isFinished(status)) ? CHECK_MS : false;
