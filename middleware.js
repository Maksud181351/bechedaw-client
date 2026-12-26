import { NextResponse } from "next/server";
// Light check only (cookie presence). Real role enforcement happens in the dashboard layouts + Express API.
export function middleware(req) {
  const has = req.cookies.getAll().some((c) => c.name.includes("session_token"));
  if (!has) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*", "/checkout/:path*", "/become-seller"] };
