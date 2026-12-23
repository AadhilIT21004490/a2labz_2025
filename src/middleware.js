import { NextResponse } from 'next/server';

// Arabic pages live under /ar, so search engines can find them. They are the
// same pages as the English ones: /ar/about shows /about with x-lang set to ar.
export function middleware(request) {
  const url = request.nextUrl.clone();
  const isArabic = /^\/ar(\/|$)/.test(url.pathname);

  // Someone who chose Arabic before and opens the home page again
  if (
    url.pathname === '/' &&
    request.cookies.get('lang')?.value === 'ar' &&
    request.headers.get('sec-fetch-dest') === 'document'
  ) {
    url.pathname = '/ar';
    return NextResponse.redirect(url);
  }

  const headers = new Headers(request.headers);
  headers.set('x-lang', isArabic ? 'ar' : 'en');
  if (!isArabic) return NextResponse.next({ request: { headers } });

  url.pathname = url.pathname.slice(3) || '/';
  return NextResponse.rewrite(url, { request: { headers } });
}

// Pages only: no API routes, Next.js files, or anything with a file extension
export const config = { matcher: ['/((?!api/|_next/|.*\\..*).*)'] };
