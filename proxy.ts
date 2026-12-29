import type { NextRequest } from "next/server";
import { auth0 } from "@/features/auth/server/auth0";

export function proxy(request: NextRequest) {
  return auth0.middleware(request);
}

export const config = {
  matcher: "/auth/:path*",
};
