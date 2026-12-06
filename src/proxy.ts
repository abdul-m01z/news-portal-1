import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

// First line of defence only. Route Handlers and Server Components check the session again.
export default auth((req) => {
  const { pathname, search } = req.nextUrl;
  const user = req.auth?.user;
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (isAuthPage) {
    if (!user) return;
    return NextResponse.redirect(new URL(user.role === "ADMIN" ? "/admin" : "/dashboard", req.nextUrl));
  }

  if (!user) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith("/admin") && user.role !== "ADMIN") {
    return NextResponse.rewrite(new URL("/forbidden", req.nextUrl), { status: 403 });
  }
});

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/login", "/register"]
};
