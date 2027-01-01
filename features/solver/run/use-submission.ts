import { useMutation, useQuery } from "@tanstack/react-query";
import { isFinished } from "@/shared/submissions/submission-status";
import { getCode } from "../editor/editor-store";
import type { EditableSetup } from "../setup/select-setup";
import { setupQuery } from "../setup/setup-query";
import {
  createSubmissionMutation,
  type SubmissionKind,
  submissionQuery,
} from "./submission-queries";

export function useSubmission(slug: string, setup: EditableSetup | undefined) {
  const create = useMutation(createSubmissionMutation);
  const id = create.data?.id ?? "";
  const { data: submission, isError } = useQuery({
    ...submissionQuery(id),
    enabled: id !== "",
  });
  const { data: detail } = useQuery({
    ...setupQuery(slug, setup?.id ?? ""),
    enabled: setup !== undefined,
  });
  const isRunning =
    submission !== undefined && !isFinished(submission.status) && !isError;

  return {
    submission,
    error: create.error,
    isStarting: create.isPending,
    canRun: detail !== undefined && !create.isPending && !isRunning,
    run(kind: SubmissionKind) {
      if (setup && detail) {
        create.mutate({
          slug,
          setupId: setup.id,
          kind,
          sourceCode: getCode(slug, setup.language, detail.starterCode),
        });
      }
    },
  };
}
