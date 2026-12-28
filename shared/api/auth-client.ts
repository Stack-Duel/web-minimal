import { getAccessToken } from "@auth0/nextjs-auth0/client";
import createClient from "openapi-fetch";
import { env } from "@/shared/env";
import type { paths } from "./generated/stackduel-api";

export const authApi = createClient<paths>({
  baseUrl: env.NEXT_PUBLIC_API_URL,
});

authApi.use({
  async onRequest({ request }) {
    request.headers.set("Authorization", `Bearer ${await getAccessToken()}`);
    return request;
  },
});
