import createIntlMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

const SESSION_TOKEN = "1takim-admin-session-2026";

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = request.cookies.get("admin-session")?.value === SESSION_TOKEN;

  // /giris'e gelen kullanıcı zaten giriş yapmışsa /admin'e yönlendir
  if ((pathname === "/giris" || pathname === "/en/giris") && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // /admin/* sayfalarına yetkisiz erişim → /giris'e yönlendir
  if ((pathname.startsWith("/admin") || pathname.startsWith("/en/admin")) && !isLoggedIn) {
    return NextResponse.redirect(new URL("/giris", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
