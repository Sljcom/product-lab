import { NextResponse } from "next/server";
import { downloadRequestSchema } from "@/validations/tailoring";
import { generateResumePdf } from "@/lib/resume/generate-pdf";
import { generateResumeDocx } from "@/lib/resume/generate-docx";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = downloadRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { tailoredText, format, contactInfo } = parsed.data;

    if (format === "pdf") {
      const buffer = await generateResumePdf(tailoredText, contactInfo);
      return new NextResponse(new Uint8Array(buffer), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="tailored-resume.pdf"',
        },
      });
    }

    const buffer = await generateResumeDocx({ text: tailoredText, contactInfo });
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": 'attachment; filename="tailored-resume.docx"',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Download failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
