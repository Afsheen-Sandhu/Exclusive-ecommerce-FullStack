// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from 'jose';

const PUBLIC_ROUTES = [
  "/",              // home
  "/shop",
  "/contact",
  "/about",
  "/product",       // product listing
  /^\/product\/[^/]+$/, // product/[id] (dynamic route regex)
  "/signup",
  "/login",
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("token")?.value;

  console.log("[MIDDLEWARE] Path:", pathname, "Token present:", !!token);

  // ✅ check if route is public
  const isPublic = PUBLIC_ROUTES.some((route) => {
    if (route instanceof RegExp) return route.test(pathname);
    return route === pathname;
  });

  // 🚨 no token + private route → redirect to login
  if (!isPublic && !token) {
    console.log("[MIDDLEWARE] No token, redirecting to /login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 🚨 already logged in → prevent /login & /signup
  if ((pathname === "/login" || pathname === "/signup") && token) {
    console.log("[MIDDLEWARE] Already logged in, redirecting to /");
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (token) {
    try {
      // jose expects a Uint8Array secret
      const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
      const { payload } = await jwtVerify(token, secret);
      console.log("[MIDDLEWARE] Decoded role:", payload.role);

      // 🚨 block admins from /profile
      if (pathname === "/profile" || pathname.startsWith("/profile/")) {
        if (payload.role === "admin") {
          console.log("[MIDDLEWARE] Admin trying to access /profile, redirecting to /admin/dashboard/profile");
          return NextResponse.redirect(new URL("/admin/dashboard/profile", req.url));
        }
      }

      // 🚨 block non-admins from /admin/*
      if (pathname.startsWith("/admin") && payload.role !== "admin") {
        console.log("[MIDDLEWARE] Non-admin trying to access /admin, redirecting to /");
        return NextResponse.redirect(new URL("/", req.url));
      }
    } catch (err) {
      console.error("[MIDDLEWARE] Invalid token", err);
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

// ✅ enforce on all relevant routes
export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/login",
    "/signup",
  ],
};
