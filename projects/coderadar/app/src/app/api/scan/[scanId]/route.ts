import { NextRequest, NextResponse } from "next/server";
import { DEMO_SCAN } from "@/lib/demo-data";

interface RouteParams {
  params: Promise<{ scanId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { scanId } = await params;

  // In production, fetch scan result from Supabase
  // For now, return demo data
  const isDemoMode = process.env.DEMO_MODE === "true";

  if (isDemoMode) {
    return NextResponse.json({
      ...DEMO_SCAN,
      id: scanId,
    });
  }

  return NextResponse.json(
    { error: "Scan not found" },
    { status: 404 },
  );
}
