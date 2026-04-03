import createIntlMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

function hasAuthCookie(request: NextRequest): boolean {
  // NextAuth v5 JWT session cookies
  return (
    request.cookies.has("authjs.session-token") ||
    request.cookies.has("__Secure-authjs.session-token") ||
    request.cookies.has("next-auth.session-token") ||
    request.cookies.has("__Secure-next-auth.session-token") ||
    /* ===== TEMPORARY - REMOVE WHEN GOOGLE AUTH IS FIXED ===== */
    request.cookies.get("temp-admin-token")?.value === "authenticated"
    /* ===== END TEMPORARY ===== */
  );
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = hasAuthCookie(request);

  // /giris'e gelen kullanici zaten giris yapmissa ana sayfaya yonlendir
  if ((pathname === "/giris" || pathname === "/en/giris") && isLoggedIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // /admin/* sayfarina yetkisiz erisim → /giris'e yonlendir
  if ((pathname.startsWith("/admin") || pathname.startsWith("/en/admin")) && !isLoggedIn) {
    return NextResponse.redirect(new URL("/giris", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
