import { useMutation, useQuery } from "@tanstack/react-query";
import { claimDrafts } from "@/shared/drafts/draft-store";
import { isFinished } from "@/shared/submissions/submission-status";
import { getCode } from "../editor/editor-store";
import { useDraftOwner } from "../editor/use-draft-owner";
import type { EditableSetup } from "../setup/select-setup";
import { setupQuery } from "../setup/setup-query";
import {
  createSubmissionMutation,
  type SubmissionKind,
  submissionQuery,
} from "./submission-queries";

export function useSubmission(slug: string, setup: EditableSetup | undefined) {
  const owner = useDraftOwner();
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
    canRun:
      detail !== undefined &&
      owner !== undefined &&
      !create.isPending &&
      !isRunning,
    run(kind: SubmissionKind) {
      if (setup && detail && owner !== undefined) {
        claimDrafts(owner);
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
