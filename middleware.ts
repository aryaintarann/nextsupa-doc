// @ts-ignore
import { withSupaAuth } from "next-supa-utils/server";

export const middleware = withSupaAuth({
  routes: [{ path: "/admin/:path*" }],
  redirectTo: "/login",
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
