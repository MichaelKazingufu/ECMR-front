
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/login', '/forgot-password']

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const accessToken = request.cookies.get('accessToken')?.value
  const refreshToken = request.cookies.get('refreshToken')?.value

  const isAuthPage = isPublicPath(pathname)

  // 1. Utilisateur déjà connecté : empêcher l'accès au login
  if (refreshToken && isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 2. Autoriser les routes publiques
  if (isAuthPage) {
    return NextResponse.next()
  }

  // 3. Protéger toutes les autres routes administratives
  if (!refreshToken) {
    const loginUrl = new URL('/login', request.url)

    loginUrl.searchParams.set(
      'callbackUrl',
      `${pathname}${request.nextUrl.search}`
    )

    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
  ],
}
