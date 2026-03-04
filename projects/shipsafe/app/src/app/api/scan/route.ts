import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { runScan } from "@/lib/scanner";

const FileSchema = z.object({
  name: z.string().min(1).max(255),
  content: z.string().min(1).max(500000),
  language: z.string().optional(),
});

const ScanRequestSchema = z.object({
  files: z.array(FileSchema).min(1).max(20),
});

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const result = ScanRequestSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid input", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const scanResult = runScan(result.data.files);

    return NextResponse.json(scanResult);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
