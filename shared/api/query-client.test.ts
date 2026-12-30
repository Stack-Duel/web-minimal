import { environmentManager } from "@tanstack/react-query";
import { afterEach, describe, expect, it } from "vitest";
import { getQueryClient } from "./query-client";

describe("getQueryClient", () => {
  afterEach(() => environmentManager.setIsServer(() => false));

  it("shares one client in the browser", () => {
    environmentManager.setIsServer(() => false);

    expect(getQueryClient()).toBe(getQueryClient());
  });

  it("never shares a client between requests on the server", () => {
    environmentManager.setIsServer(() => true);

    expect(getQueryClient()).not.toBe(getQueryClient());
  });
});
