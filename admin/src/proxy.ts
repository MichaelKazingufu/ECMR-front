
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = [
  '/login',
  '/forgot-password',
]

const DEFAULT_REDIRECT = '/dashboard'

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (path) =>
      pathname === path ||
      pathname.startsWith(`${path}/`)
  )
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  const refreshToken = request.cookies.get('refreshToken')?.value

  const isAuthPage = isPublicPath(pathname)

  // Already authenticated: redirect away from auth pages
  if (refreshToken && isAuthPage) {
    return NextResponse.redirect(
      new URL(DEFAULT_REDIRECT, request.url)
    )
  }

  // Allow public authentication pages
  if (isAuthPage) {
    return NextResponse.next()
  }

  // Protect all other routes
  if (!refreshToken) {
    const loginUrl = new URL('/login', request.url)

    const callbackUrl = `${pathname}${search}`

    loginUrl.searchParams.set('callbackUrl', callbackUrl)

    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
  ],
}
