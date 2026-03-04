import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    // Exchange the code for a session using Supabase Auth
    // In production, use @supabase/ssr to create server client and exchange code
  }

  return NextResponse.redirect(new URL("/dashboard", requestUrl.origin));
}
