import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // In MVP, reports are stored in sessionStorage client-side
  // This endpoint will be used when we add Supabase persistence
  // For now, return a placeholder response

  return NextResponse.json(
    { error: "Report not found", id },
    { status: 404 }
  );
}
