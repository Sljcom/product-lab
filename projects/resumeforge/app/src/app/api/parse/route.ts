import { NextResponse } from "next/server";
import { parsePdf } from "@/lib/resume/parse-pdf";
import { parseDocx } from "@/lib/resume/parse-docx";
import { MAX_FILE_SIZE } from "@/types/resume";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const text = formData.get("text") as string | null;

    // Handle pasted text
    if (text) {
      if (text.length < 50) {
        return NextResponse.json({ error: "Resume text is too short" }, { status: 400 });
      }
      return NextResponse.json({ rawText: text, parsed: null });
    }

    // Handle file upload
    if (!file) {
      return NextResponse.json({ error: "No file or text provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File exceeds 5MB limit" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let rawText: string;

    if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
      rawText = await parsePdf(buffer);
    } else if (
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.endsWith(".docx")
    ) {
      rawText = await parseDocx(buffer);
    } else {
      return NextResponse.json({ error: "Unsupported file format. Please upload a PDF or DOCX." }, { status: 400 });
    }

    if (rawText.length < 50) {
      return NextResponse.json(
        { error: "Could not extract enough text from the file. Please try pasting your resume as text." },
        { status: 400 }
      );
    }

    return NextResponse.json({ rawText, parsed: null });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to parse resume";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
