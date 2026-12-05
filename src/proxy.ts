import { getSessionCookie } from "better-auth/cookies";
import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const AUTH_PAGES = ["/login", "/register"];

export async function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl;

	if (AUTH_PAGES.includes(pathname)) {
		// Verify the session, so an old or invalid cookie doesn't lock users out
		const session = await auth.api.getSession({ headers: request.headers });
		if (session) return NextResponse.redirect(new URL("/", request.url));
		return NextResponse.next();
	}

	// Private pages
	if (getSessionCookie(request)) return NextResponse.next();
	const url = new URL("/login", request.url);
	url.searchParams.set("next", pathname);
	return NextResponse.redirect(url);
}

export const config = {
	matcher: [
		"/login",
		"/register",
		"/create-event",
		"/manage-events/:path*",
		"/joined-events",
		"/profile",
	],
};
