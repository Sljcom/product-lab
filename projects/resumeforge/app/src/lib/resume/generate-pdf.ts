import ReactPDF, { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import React from "react";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.5,
  },
  heading: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#333333",
    paddingBottom: 3,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
    textAlign: "center",
  },
  contactLine: {
    fontSize: 10,
    textAlign: "center",
    color: "#555555",
    marginBottom: 2,
  },
  text: {
    fontSize: 11,
    marginBottom: 2,
  },
  bullet: {
    fontSize: 11,
    marginBottom: 2,
    marginLeft: 12,
  },
});

interface ContactInfo {
  name?: string;
  email?: string;
  phone?: string;
}

function buildResumeDocument(text: string, contactInfo?: ContactInfo) {
  const lines = text.split("\n").filter((line) => line.trim().length > 0);

  const children: React.ReactElement[] = [];

  if (contactInfo?.name) {
    children.push(React.createElement(Text, { key: "name", style: styles.name }, contactInfo.name));
  }
  if (contactInfo?.email) {
    const contactText = [contactInfo.email, contactInfo.phone].filter(Boolean).join(" | ");
    children.push(React.createElement(Text, { key: "contact", style: styles.contactLine }, contactText));
  }

  const lineElements = lines.map((line, i) => {
    const trimmed = line.trim();
    const isHeading = trimmed === trimmed.toUpperCase() && trimmed.length > 2 && trimmed.length < 60;
    const isBullet = trimmed.startsWith("•") || trimmed.startsWith("-") || trimmed.startsWith("*");

    if (isHeading) {
      return React.createElement(Text, { key: `l${i}`, style: styles.heading }, trimmed);
    }
    if (isBullet) {
      return React.createElement(Text, { key: `l${i}`, style: styles.bullet }, trimmed);
    }
    return React.createElement(Text, { key: `l${i}`, style: styles.text }, trimmed);
  });

  children.push(
    React.createElement(View, { key: "body", style: { marginTop: contactInfo?.name ? 16 : 0 } }, ...lineElements)
  );

  const page = React.createElement(Page, { size: "A4" as const, style: styles.page }, ...children);
  return React.createElement(Document, {}, page);
}

export async function generateResumePdf(
  text: string,
  contactInfo?: ContactInfo
): Promise<Buffer> {
  const doc = buildResumeDocument(text, contactInfo);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stream = await ReactPDF.renderToStream(doc as any);

  const chunks: Uint8Array[] = [];
  for await (const chunk of stream) {
    chunks.push(chunk as Uint8Array);
  }
  return Buffer.concat(chunks);
}
