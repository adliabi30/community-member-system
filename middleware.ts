import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret:
      process.env.NEXTAUTH_SECRET ??
      (process.env.NODE_ENV === "production"
        ? undefined
        : "tifid-local-development-secret-key"),
  });

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isStaff = token.role === "ADMIN" || token.role === "STAFF";
  if (!isStaff && request.nextUrl.pathname.startsWith("/dashboard")) {
    // Members who sign in are allowed on /dashboard overview to view their card,
    // while management routes under /dashboard/members and /dashboard/events require staff.
    const staffOnlyPaths = [
      "/dashboard/members",
      "/dashboard/events",
    ];
    if (
      staffOnlyPaths.some((path) => request.nextUrl.pathname.startsWith(path))
    ) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
