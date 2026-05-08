import { NextResponse } from 'next/server'

export function middleware(request: Request) {
  return NextResponse.redirect('https://social-publisher-mshor1216.zocomputer.io', 302)
}

export const config = {
  matcher: '/(.*)',
}
