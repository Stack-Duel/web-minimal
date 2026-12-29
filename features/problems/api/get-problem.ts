import "server-only";
import { cacheLife } from "next/cache";
import { ApiError, api } from "@/shared/api/client";

export async function getProblem(slug: string) {
  "use cache";
  cacheLife("minutes");

  const { data, response } = await api.GET("/api/v1/problems/{slug}", {
    params: { path: { slug } },
  });

  if (response.status === 404) {
    return null;
  }

  if (!data) {
    throw new ApiError(response.status);
  }

  return data;
}
