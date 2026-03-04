import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  // In production: fetch user's connected repos from Supabase
  // For now, return empty array (demo data handled client-side)
  return NextResponse.json({ repos: [] });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { githubRepoId, fullName, isPrivate, language } = body;

    if (!githubRepoId || !fullName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // In production:
    // 1. Verify user is authenticated
    // 2. Check repo limits based on plan
    // 3. Insert repo into Supabase
    // 4. Return the new repo record

    return NextResponse.json(
      {
        id: crypto.randomUUID(),
        githubRepoId,
        fullName,
        isPrivate: isPrivate ?? false,
        language: language ?? null,
        createdAt: new Date().toISOString(),
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
