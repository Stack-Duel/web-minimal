import { type NextRequest, NextResponse } from "next/server";
import { auth0 } from "@/features/auth/server/auth0";

export async function proxy(request: NextRequest) {
  const isAuthRoute = request.nextUrl.pathname.startsWith("/auth/");

  if (isAuthRoute || (await auth0.getSession(request))) {
    return auth0.middleware(request);
  }

  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/auth/:path*", "/settings/:path*", "/welcome"],
};
