import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

const ADMIN_HOST = "admin.planetsynergy.ng";

function isAdminHost(host: string) {
  const h = host.toLowerCase();
  return h === ADMIN_HOST || h.endsWith(`.${ADMIN_HOST}`);
}

function isStaticPath(pathname: string) {
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/icon.svg" ||
    pathname === "/favicon.ico"
  ) {
    return true;
  }
  const last = pathname.split("/").pop() ?? "";
  return last.includes(".");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isStaticPath(pathname)) return NextResponse.next();

  const host = request.headers.get("host") ?? "";
  const isAdminHostReq = isAdminHost(host);
  const isAdminPath = pathname.startsWith("/admin");

  // On the admin subdomain, map requests onto /admin routes.
  // On the main domain, only /admin paths are admin requests.
  let adminPath: string | null = null;
  if (isAdminHostReq) {
    if (pathname === "/") adminPath = "/admin";
    else if (!isAdminPath) adminPath = `/admin${pathname}`;
    else adminPath = pathname;
  } else if (isAdminPath) {
    adminPath = pathname;
  }

  if (!adminPath) return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  // Main domain: existing /admin protection (serve route directly).
  if (!isAdminHostReq) {
    if (!session) {
      const loginUrl = new URL("/admin/login", request.url);
      if (adminPath !== "/admin") {
        loginUrl.searchParams.set("next", adminPath);
      }
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // Admin subdomain: enforce session, then rewrite onto /admin route.
  if (adminPath === "/admin/login") {
    if (session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    request.nextUrl.pathname = "/admin/login";
    return NextResponse.rewrite(request.nextUrl);
  }

  if (!session) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    if (adminPath !== "/admin") {
      loginUrl.searchParams.set("next", adminPath);
    }
    return NextResponse.redirect(loginUrl);
  }

  request.nextUrl.pathname = adminPath;
  return NextResponse.rewrite(request.nextUrl);
}
