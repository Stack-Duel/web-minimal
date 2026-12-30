import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { getProblem } from "@/features/problems/api/get-problem";
import { mockApi } from "../support/fake-api";
import { helloWorld, problemPage, twoSum } from "../support/problems";

const route = "GET /api/v1/problems/two-sum";

describe("getProblem", () => {
  it("loads a problem", async () => {
    mockApi({ [route]: () => ({ body: { ...twoSum, question: "Add." } }) });

    await expect(getProblem("two-sum")).resolves.toMatchObject({
      title: "Two Sum",
    });
  });

  it("returns nothing for a missing problem", async () => {
    mockApi({ [route]: () => ({ status: 404, body: {} }) });

    await expect(getProblem("two-sum")).resolves.toBeNull();
  });

  it("fails to load a problem when the API is down", async () => {
    mockApi({ [route]: () => ({ status: 503, body: {} }) });

    await expect(getProblem("two-sum")).rejects.toMatchObject({ status: 503 });
  });
});

describe("sitemap", () => {
  it("lists every page of problems in the sitemap", async () => {
    mockApi({
      "GET /api/v1/problems": ({ url }) => {
        const isFirst = new URL(url).searchParams.get("page") === "1";
        return {
          body: problemPage([isFirst ? twoSum : helloWorld], {
            hasNext: isFirst,
          }),
        };
      },
    });
    const urls = (await sitemap()).map(({ url }) => url);

    expect(urls).toEqual([
      "https://stackduel.test/",
      "https://stackduel.test/problems",
      "https://stackduel.test/problems/two-sum",
      "https://stackduel.test/problems/hello-world",
    ]);
  });

  it("still serves a sitemap when the API is down", async () => {
    mockApi({ "GET /api/v1/problems": () => ({ status: 500, body: {} }) });

    await expect(sitemap()).resolves.toHaveLength(2);
  });
});
