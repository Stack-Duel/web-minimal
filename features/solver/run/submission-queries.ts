import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError, type Schemas } from "@/shared/api/client";
import { submissionsKey } from "@/shared/submissions/submission-history";
import { isFinished } from "@/shared/submissions/submission-status";
import { isWatching, stopWatching, watchSubmission } from "./submission-updates";

const CHECK_MS = 2_000;
const CHECK_WHILE_WATCHING_MS = 15_000;

export type SubmissionKind = Schemas["SubmissionKind"];

type NewSubmission = {
  slug: string;
  setupId: string;
  kind: SubmissionKind;
  sourceCode: string;
};

export class SetupChangedError extends Error {
  constructor() {
    super("The problem setup no longer exists.");
    this.name = "SetupChangedError";
  }
}

async function hasProfile() {
  const { response } = await authApi.GET("/api/v1/me");
  return response.status !== 404;
}

export const submissionQuery = (id: string) =>
  queryOptions({
    queryKey: ["submission", id],
    queryFn: async ({ client, signal }) => {
      const { data, response } = await authApi.GET(
        "/api/v1/submissions/{id}",
        { params: { path: { id } }, signal },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      if (isFinished(data.status)) {
        void client.invalidateQueries({ queryKey: submissionsKey });

        if (isWatching(id)) {
          stopWatching();
        }
      }

      return data;
    },
    refetchInterval: ({ state }) => {
      if (state.data && isFinished(state.data.status)) {
        return false;
      }

      return isWatching(id) ? CHECK_WHILE_WATCHING_MS : CHECK_MS;
    },
  });

export const createSubmissionMutation = mutationOptions({
  mutationFn: async ({ slug, setupId, kind, sourceCode }: NewSubmission) => {
    const { data, response } = await authApi.POST(
      "/api/v1/problems/{slug}/setups/{setupId}/submissions",
      { params: { path: { slug, setupId } }, body: { kind, sourceCode } },
    );

    if (response.status === 404 && (await hasProfile())) {
      throw new SetupChangedError();
    }

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
  onSuccess: (submission, _new, _result, { client }) => {
    const { queryKey } = submissionQuery(submission.id);
    client.setQueryData(queryKey, submission);
    void client.invalidateQueries({ queryKey: submissionsKey });
    void watchSubmission(submission.id, () =>
      client.invalidateQueries({ queryKey, refetchType: "all" }),
    );
  },
});
