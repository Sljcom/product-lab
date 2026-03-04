import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  // In production, sign out via Supabase and clear session
  return NextResponse.redirect(new URL("/", requestUrl.origin));
}
