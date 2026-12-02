import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const locale = request.cookies.get('sarah-language')?.value === 'ar' ? 'ar' : 'en';
  const url = request.nextUrl.clone();
  url.pathname = '/' + locale;
  const response = NextResponse.redirect(url, 307);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = { matcher: '/' };
