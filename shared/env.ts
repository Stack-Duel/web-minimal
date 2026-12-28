import { createEnv } from "@t3-oss/env-nextjs";
import { minLength, nonEmpty, pipe, string, url } from "valibot";

const requiredString = pipe(string(), nonEmpty());
const requiredUrl = pipe(string(), url());

export const env = createEnv({
  server: {
    APP_BASE_URL: requiredUrl,
    AUTH0_DOMAIN: requiredString,
    AUTH0_CLIENT_ID: requiredString,
    AUTH0_CLIENT_SECRET: requiredString,
    AUTH0_AUDIENCE: requiredString,
    AUTH0_SECRET: pipe(string(), minLength(32)),
  },
  client: {
    NEXT_PUBLIC_API_URL: requiredUrl,
  },
  experimental__runtimeEnv: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  emptyStringAsUndefined: true,
});
