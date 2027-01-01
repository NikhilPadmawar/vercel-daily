import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  if (!request.cookies.has("sub_token")) res.headers.set("x-paywall", "on");
  return res;
}

export const config = { matcher: "/articles/:path*" };