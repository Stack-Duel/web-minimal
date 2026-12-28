import createClient from "openapi-fetch";
import type { components, paths } from "./generated/stackduel-api";

export type Schemas = components["schemas"];

export const api = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
});

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`The API responded with status ${status}.`);
    this.name = "ApiError";
  }
}
