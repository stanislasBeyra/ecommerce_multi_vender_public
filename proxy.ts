import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const STAFF_ROLES = ["vendeur", "gerant", "caissier", "admin"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = request.cookies.get("cid_role")?.value;

  if (pathname.startsWith("/dashboard")) {
    if (!role || !STAFF_ROLES.includes(role)) {
      const url = new URL("/auth/connexion", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  if (pathname.startsWith("/client")) {
    if (!role) {
      const url = new URL("/auth/connexion", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/client/:path*", "/dashboard/:path*"],
};
