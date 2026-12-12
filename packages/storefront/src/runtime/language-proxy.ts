import { NextResponse, type NextRequest } from 'next/server';

import { isLanguage, languageCookie } from '@shop/storefront/shared/i18n/resources';

// A shared language URL takes precedence over the visitor's saved preference.
export function languageProxy(request: NextRequest) {
  const language = request.nextUrl.searchParams.get('lang');

  if (!isLanguage(language)) {
    return NextResponse.next();
  }

  request.cookies.set(languageCookie, language);
  const response = NextResponse.next({ request: { headers: request.headers } });

  if (request.headers.get('accept')?.includes('text/html')) {
    response.cookies.set(languageCookie, language, {
      path: '/',
      sameSite: 'lax',
      maxAge: 31536000,
    });
  }

  return response;
}
