import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  Packer,
  AlignmentType,
  BorderStyle,
} from "docx";

interface GenerateDocxOptions {
  text: string;
  contactInfo?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}

export async function generateResumeDocx({
  text,
  contactInfo,
}: GenerateDocxOptions): Promise<Buffer> {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);
  const paragraphs: Paragraph[] = [];

  if (contactInfo?.name) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: contactInfo.name,
            bold: true,
            size: 32,
            font: "Calibri",
          }),
        ],
        spacing: { after: 100 },
      })
    );
  }

  if (contactInfo?.email || contactInfo?.phone) {
    paragraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: [contactInfo.email, contactInfo.phone].filter(Boolean).join(" | "),
            size: 20,
            color: "555555",
            font: "Calibri",
          }),
        ],
        spacing: { after: 200 },
      })
    );
  }

  for (const line of lines) {
    const trimmed = line.trim();
    const isHeading =
      trimmed === trimmed.toUpperCase() && trimmed.length > 2 && trimmed.length < 60;
    const isBullet =
      trimmed.startsWith("•") || trimmed.startsWith("-") || trimmed.startsWith("*");

    if (isHeading) {
      paragraphs.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [
            new TextRun({
              text: trimmed,
              bold: true,
              size: 24,
              font: "Calibri",
            }),
          ],
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 1, color: "333333" },
          },
          spacing: { before: 240, after: 120 },
        })
      );
    } else if (isBullet) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmed,
              size: 22,
              font: "Calibri",
            }),
          ],
          indent: { left: 360 },
          spacing: { after: 60 },
        })
      );
    } else {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: trimmed,
              size: 22,
              font: "Calibri",
            }),
          ],
          spacing: { after: 60 },
        })
      );
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children: paragraphs,
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
