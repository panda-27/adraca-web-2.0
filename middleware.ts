import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// STRICT Source of Truth - 2-letter ISO codes only
// Sovereign Polyglot Architecture: 8 core languages
const locales = ['en', 'de', 'fr', 'es', 'it', 'ja', 'hi', 'ar'];
const defaultLocale = 'en';

// IMPORTANT: Next.js requires this function to be named "middleware"
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Ignore internal files
    if (pathname.match(/^\/(_next|api|favicon\.ico|.*\..*)/)) {
        return NextResponse.next();
    }

    // 2. CHECK: Is there ALREADY a supported locale?
    // We check if the path starts with /en, /de, /fr, etc.
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) {
        return NextResponse.next();
    }

    // 3. AUTO-CORRECT: If user visits /en-us/..., strip it and redirect to /en/...
    // This fixes the "Legacy Mission 7" links.
    if (pathname.startsWith('/en-us')) {
        const cleanPath = pathname.replace('/en-us', '');
        const url = request.nextUrl.clone();
        url.pathname = `/${defaultLocale}${cleanPath}`;
        return NextResponse.redirect(url);
    }

    // 4. Default Redirect (if no locale found)
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
