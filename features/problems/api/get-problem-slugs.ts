import "server-only";
import { cacheLife } from "next/cache";
import { ApiError, api } from "@/shared/api/client";

const PAGE_SIZE = 200;

export async function getProblemSlugs() {
  "use cache";
  cacheLife("hours");

  const slugs: string[] = [];

  for (let page = 1; ; page += 1) {
    const { data, response } = await api.GET("/api/v1/problems", {
      params: { query: { page, size: PAGE_SIZE, orderBy: "Oldest" } },
    });

    if (!data) {
      throw new ApiError(response.status);
    }

    slugs.push(...data.results.map(({ slug }) => slug));

    if (!data.hasNext) {
      return slugs;
    }
  }
}
