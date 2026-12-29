import "server-only";
import type { OnCallbackHook } from "@auth0/nextjs-auth0/types";
import { NextResponse } from "next/server";
import { api } from "@/shared/api/client";
import { links } from "@/shared/links";

const PROFILE_CHECK_TIMEOUT_MS = 3000;

async function needsSetup(accessToken: string) {
  try {
    const { data, response } = await api.GET("/api/v1/me", {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(PROFILE_CHECK_TIMEOUT_MS),
      cache: "no-store",
    });
    return response.status === 404 || data?.isSetupComplete === false;
  } catch {
    return false;
  }
}

export const redirectAfterLogin: OnCallbackHook = async (
  error,
  { appBaseUrl, returnTo },
  session,
) => {
  if (error) {
    return new NextResponse(error.message, { status: 500 });
  }

  const accessToken = session?.tokenSet.accessToken;
  const path =
    accessToken && (await needsSetup(accessToken))
      ? links.welcome
      : (returnTo ?? links.afterLogin);

  return NextResponse.redirect(new URL(path, appBaseUrl));
};
