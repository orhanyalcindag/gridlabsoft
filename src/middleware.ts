import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/jwt";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method.toUpperCase();

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  // 1. Admin Login sayfası: zaten oturum varsa /admin'e yönlendir
  if (pathname === "/admin/login") {
    if (session) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  // 2. /admin ve altındaki tüm sayfalar: oturum yoksa /admin/login'e yönlendir
  if (pathname.startsWith("/admin")) {
    if (!session) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  // 3. API koruma katmanı
  if (pathname.startsWith("/api")) {
    // Public auth endpoints
    if (
      pathname === "/api/auth/login" ||
      pathname === "/api/auth/logout" ||
      pathname === "/api/auth/me"
    ) {
      return NextResponse.next();
    }

    // Uploaded file reader endpoint (public read)
    if (pathname.startsWith("/api/uploads/") && method === "GET") {
      return NextResponse.next();
    }

    // Public contact form submission (POST /api/contact only)
    if (pathname === "/api/contact" && method === "POST") {
      return NextResponse.next();
    }

    // Public read-only endpoints for frontend
    const publicReadPrefixes = [
      "/api/references",
      "/api/news",
      "/api/announcements",
      "/api/health",
      "/api/settings/theme",
    ];
    if (
      method === "GET" &&
      publicReadPrefixes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      )
    ) {
      return NextResponse.next();
    }

    // All other API calls (POST/PUT/PATCH/DELETE + GET /api/contact + /api/upload) require valid admin session
    if (!session) {
      return NextResponse.json(
        { error: "Yetkisiz erişim. Oturum açmanız gerekiyor." },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
