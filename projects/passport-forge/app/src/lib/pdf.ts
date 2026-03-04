import PDFDocument from "pdfkit";
import type { Product, Profile, ComplianceDetail, MaterialEntry } from "@/types/database";
import { COUNTRIES, CARE_PRESETS, PRODUCT_CATEGORIES } from "@/lib/constants";
import { generateQRCodePNG } from "@/lib/qr";

// PassportForge brand colors
const COLORS = {
  forgeBlue: "#1B4965",
  forgeTeal: "#62B6CB",
  craftGold: "#CAA53D",
  leafGreen: "#2D6A4F",
  successGreen: "#059669",
  warningAmber: "#D97706",
  errorRed: "#DC2626",
  ink: "#1A1A2E",
  charcoal: "#3D3D4F",
  slate: "#6B7280",
  cloud: "#E5E7EB",
  mist: "#F3F4F6",
  white: "#FFFFFF",
};

// Material chart colors (matching passport page)
const MATERIAL_COLORS = [
  "#62B6CB", "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F",
  "#3B82F6", "#D97706", "#059669", "#9333EA",
];

function countryName(code: string | null): string {
  if (!code) return "—";
  return COUNTRIES.find((c) => c.code === code)?.name ?? code;
}

function categoryLabel(cat: string): string {
  return PRODUCT_CATEGORIES.find((c) => c.value === cat)?.label ?? cat;
}

function careLabel(presetId: string): string {
  return CARE_PRESETS.find((p) => p.id === presetId)?.label ?? presetId;
}

function complianceStatusLabel(status: string): string {
  switch (status) {
    case "compliant": return "Compliant";
    case "partial": return "Partially Compliant";
    case "non_compliant": return "Non-Compliant";
    case "draft": return "Draft";
    default: return status;
  }
}

function complianceStatusColor(status: string): string {
  switch (status) {
    case "compliant": return COLORS.successGreen;
    case "partial": return COLORS.warningAmber;
    case "non_compliant": return COLORS.errorRed;
    default: return COLORS.slate;
  }
}

interface GeneratePDFOptions {
  product: Product;
  profile: Profile;
  passportUrl: string;
  qrCodeBuffer: Buffer;
}

export async function generateCompliancePDF(options: GeneratePDFOptions): Promise<Buffer> {
  const { product, profile, passportUrl, qrCodeBuffer } = options;

  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 50, bottom: 50, left: 50, right: 50 },
      info: {
        Title: `Digital Product Passport — ${product.name}`,
        Author: profile.brand_name,
        Subject: "EU ESPR Digital Product Passport Compliance Report",
        Creator: "PassportForge",
      },
    });

    doc.on("data", (chunk: Uint8Array) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

    // =========================================================================
    // HEADER — Brand bar with compliance status
    // =========================================================================
    doc
      .rect(0, 0, doc.page.width, 4)
      .fill(COLORS.forgeBlue);

    doc.moveDown(0.5);

    // Brand name and report title
    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor(COLORS.forgeBlue)
      .text(profile.brand_name.toUpperCase(), { align: "left" });

    doc.moveDown(0.3);

    doc
      .font("Helvetica-Bold")
      .fontSize(22)
      .fillColor(COLORS.ink)
      .text("Digital Product Passport", { align: "left" });

    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(COLORS.slate)
      .text("EU ESPR Compliance Report", { align: "left" });

    doc.moveDown(0.8);

    // Compliance status badge
    const statusColor = complianceStatusColor(product.compliance_status);
    const statusLabel = complianceStatusLabel(product.compliance_status);
    const badgeWidth = doc.widthOfString(statusLabel) + 24;
    const badgeX = doc.page.margins.left;
    const badgeY = doc.y;

    doc
      .roundedRect(badgeX, badgeY, badgeWidth, 22, 11)
      .fill(statusColor);

    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .fillColor(COLORS.white)
      .text(statusLabel, badgeX + 12, badgeY + 6, { width: badgeWidth - 24, align: "center" });

    doc.y = badgeY + 32;

    // Horizontal divider
    drawDivider(doc, pageWidth);

    // =========================================================================
    // PRODUCT INFORMATION
    // =========================================================================
    sectionTitle(doc, "Product Information");

    const leftColWidth = pageWidth * 0.6;
    const rightColWidth = pageWidth * 0.35;
    const rightColX = doc.page.margins.left + pageWidth - rightColWidth;
    const productInfoY = doc.y;

    // Left column — product details table
    infoRow(doc, "Product Name", product.name, leftColWidth);
    infoRow(doc, "Category", categoryLabel(product.category), leftColWidth);
    if (product.sku) {
      infoRow(doc, "SKU", product.sku, leftColWidth);
    }
    if (product.manufacturing_country) {
      const location = [
        countryName(product.manufacturing_country),
        product.manufacturing_city,
      ].filter(Boolean).join(", ");
      infoRow(doc, "Manufacturing Location", location, leftColWidth);
    }
    if (product.weight_grams) {
      infoRow(doc, "Weight", `${product.weight_grams}g`, leftColWidth);
    }
    if (product.dimensions) {
      const d = product.dimensions;
      const parts = [d.length, d.width, d.height].filter((v): v is number => v != null);
      if (parts.length > 0) {
        infoRow(doc, "Dimensions", `${parts.join(" × ")} ${d.unit}`, leftColWidth);
      }
    }
    infoRow(doc, "Status", product.status === "published" ? "Published" : "Draft", leftColWidth);
    infoRow(doc, "Report Generated", new Date().toLocaleDateString("en-GB", {
      year: "numeric", month: "long", day: "numeric",
    }), leftColWidth);

    const afterLeftCol = doc.y;

    // Right column — QR code
    doc.y = productInfoY;
    try {
      doc.image(qrCodeBuffer, rightColX + (rightColWidth - 100) / 2, productInfoY, {
        width: 100,
        height: 100,
      });
      doc
        .font("Helvetica")
        .fontSize(7)
        .fillColor(COLORS.slate)
        .text("Scan for digital passport", rightColX, productInfoY + 104, {
          width: rightColWidth,
          align: "center",
        });
    } catch {
      // If QR image fails, skip gracefully
    }

    doc.y = Math.max(afterLeftCol, productInfoY + 120);
    doc.moveDown(0.5);

    // =========================================================================
    // MATERIAL COMPOSITION
    // =========================================================================
    if (product.materials.length > 0) {
      drawDivider(doc, pageWidth);
      sectionTitle(doc, "Material Composition");

      // Material bar chart
      drawMaterialBar(doc, product.materials, pageWidth);
      doc.moveDown(0.6);

      // Material table
      const tableTop = doc.y;
      const colMaterial = pageWidth * 0.35;
      const colPercent = pageWidth * 0.15;
      const colOrigin = pageWidth * 0.25;
      const colCert = pageWidth * 0.25;

      // Header row
      doc
        .font("Helvetica-Bold")
        .fontSize(8)
        .fillColor(COLORS.charcoal);

      let tableX = doc.page.margins.left;
      doc.text("Material", tableX, tableTop, { width: colMaterial });
      doc.text("%", tableX + colMaterial, tableTop, { width: colPercent, align: "center" });
      doc.text("Origin", tableX + colMaterial + colPercent, tableTop, { width: colOrigin });
      doc.text("Certification", tableX + colMaterial + colPercent + colOrigin, tableTop, { width: colCert });

      doc.y = tableTop + 14;

      doc
        .moveTo(doc.page.margins.left, doc.y)
        .lineTo(doc.page.margins.left + pageWidth, doc.y)
        .lineWidth(0.5)
        .strokeColor(COLORS.cloud)
        .stroke();

      doc.y += 4;

      // Data rows
      product.materials.forEach((m) => {
        checkPageBreak(doc, 20);
        const rowY = doc.y;

        doc.font("Helvetica").fontSize(8).fillColor(COLORS.ink);
        tableX = doc.page.margins.left;
        doc.text(m.name, tableX, rowY, { width: colMaterial });
        doc.text(`${m.percentage}%`, tableX + colMaterial, rowY, { width: colPercent, align: "center" });
        doc.text(countryName(m.origin_country), tableX + colMaterial + colPercent, rowY, { width: colOrigin });
        doc.text(m.certification ?? "—", tableX + colMaterial + colPercent + colOrigin, rowY, { width: colCert });

        doc.y = rowY + 16;
      });

      doc.moveDown(0.3);
    }

    // =========================================================================
    // ORIGIN STORY
    // =========================================================================
    if (product.origin_story) {
      checkPageBreak(doc, 80);
      drawDivider(doc, pageWidth);
      sectionTitle(doc, "Origin & Provenance");

      doc
        .font("Helvetica")
        .fontSize(9)
        .fillColor(COLORS.charcoal)
        .text(product.origin_story, {
          width: pageWidth,
          lineGap: 3,
        });

      doc.moveDown(0.5);
    }

    // =========================================================================
    // CARE & MAINTENANCE
    // =========================================================================
    if (product.care_instructions && (product.care_instructions.preset.length > 0 || product.care_instructions.custom)) {
      checkPageBreak(doc, 60);
      drawDivider(doc, pageWidth);
      sectionTitle(doc, "Care & Maintenance");

      if (product.care_instructions.preset.length > 0) {
        const careLabels = product.care_instructions.preset.map(careLabel);
        drawTagList(doc, careLabels, pageWidth);
        doc.moveDown(0.4);
      }

      if (product.care_instructions.custom) {
        doc
          .font("Helvetica")
          .fontSize(9)
          .fillColor(COLORS.charcoal)
          .text(product.care_instructions.custom, { width: pageWidth, lineGap: 2 });
        doc.moveDown(0.3);
      }

      if (product.repair_guidance) {
        doc
          .font("Helvetica-Bold")
          .fontSize(8)
          .fillColor(COLORS.ink)
          .text("Repair Guidance:", { width: pageWidth });
        doc
          .font("Helvetica")
          .fontSize(9)
          .fillColor(COLORS.charcoal)
          .text(product.repair_guidance, { width: pageWidth, lineGap: 2 });
        doc.moveDown(0.3);
      }

      if (product.end_of_life) {
        doc
          .font("Helvetica-Bold")
          .fontSize(8)
          .fillColor(COLORS.ink)
          .text("End-of-Life:", { width: pageWidth });
        doc
          .font("Helvetica")
          .fontSize(9)
          .fillColor(COLORS.charcoal)
          .text(product.end_of_life, { width: pageWidth, lineGap: 2 });
      }

      doc.moveDown(0.5);
    }

    // =========================================================================
    // CERTIFICATIONS
    // =========================================================================
    if (product.certifications.length > 0) {
      checkPageBreak(doc, 50);
      drawDivider(doc, pageWidth);
      sectionTitle(doc, "Certifications & Standards");

      drawTagList(doc, product.certifications, pageWidth);
      doc.moveDown(0.5);
    }

    // =========================================================================
    // COMPLIANCE DETAILS
    // =========================================================================
    if (product.compliance_details.length > 0) {
      checkPageBreak(doc, 60);
      drawDivider(doc, pageWidth);
      sectionTitle(doc, "ESPR Compliance Checklist");

      product.compliance_details.forEach((detail) => {
        checkPageBreak(doc, 18);
        drawComplianceRow(doc, detail, pageWidth);
      });

      doc.moveDown(0.5);
    }

    // =========================================================================
    // FOOTER
    // =========================================================================
    drawDivider(doc, pageWidth);
    doc.moveDown(0.3);

    doc
      .font("Helvetica")
      .fontSize(7)
      .fillColor(COLORS.slate)
      .text(
        `This Digital Product Passport was generated by PassportForge on ${new Date().toISOString().split("T")[0]}. ` +
        `Online version: ${passportUrl}`,
        { width: pageWidth, align: "center" },
      );

    doc.moveDown(0.2);

    doc
      .font("Helvetica")
      .fontSize(7)
      .fillColor(COLORS.slate)
      .text(
        "PassportForge helps small brands and artisan makers comply with the EU Ecodesign for Sustainable Products Regulation (ESPR).",
        { width: pageWidth, align: "center" },
      );

    // Finish
    doc.end();
  });
}

// =============================================================================
// Helper drawing functions
// =============================================================================

function sectionTitle(doc: PDFKit.PDFDocument, title: string): void {
  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor(COLORS.forgeBlue)
    .text(title);
  doc.moveDown(0.4);
}

function drawDivider(doc: PDFKit.PDFDocument, width: number): void {
  doc.moveDown(0.3);
  doc
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.margins.left + width, doc.y)
    .lineWidth(0.5)
    .strokeColor(COLORS.cloud)
    .stroke();
  doc.moveDown(0.5);
}

function infoRow(doc: PDFKit.PDFDocument, label: string, value: string, maxWidth: number): void {
  const rowY = doc.y;

  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(COLORS.slate)
    .text(label, doc.page.margins.left, rowY, { width: 120 });

  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(COLORS.ink)
    .text(value, doc.page.margins.left + 120, rowY, { width: maxWidth - 120 });

  doc.y = rowY + 18;
}

function drawMaterialBar(doc: PDFKit.PDFDocument, materials: MaterialEntry[], width: number): void {
  const barHeight = 16;
  const barY = doc.y;
  let barX = doc.page.margins.left;

  materials.forEach((m, i) => {
    const segmentWidth = (m.percentage / 100) * width;
    const color = MATERIAL_COLORS[i % MATERIAL_COLORS.length];

    if (i === 0) {
      doc.roundedRect(barX, barY, segmentWidth, barHeight, 4).fill(color);
    } else if (i === materials.length - 1) {
      doc.roundedRect(barX, barY, segmentWidth, barHeight, 4).fill(color);
    } else {
      doc.rect(barX, barY, segmentWidth, barHeight).fill(color);
    }

    barX += segmentWidth;
  });

  doc.y = barY + barHeight + 6;

  // Legend
  let legendX = doc.page.margins.left;
  const legendY = doc.y;

  materials.forEach((m, i) => {
    const color = MATERIAL_COLORS[i % MATERIAL_COLORS.length];
    const label = `${m.name} ${m.percentage}%`;
    const labelWidth = doc.font("Helvetica").fontSize(7).widthOfString(label) + 16;

    if (legendX + labelWidth > doc.page.margins.left + width) {
      legendX = doc.page.margins.left;
      doc.y += 12;
    }

    const dotY = doc.y;
    doc.circle(legendX + 4, dotY + 4, 3).fill(color);
    doc
      .font("Helvetica")
      .fontSize(7)
      .fillColor(COLORS.charcoal)
      .text(label, legendX + 10, dotY, { lineBreak: false });

    legendX += labelWidth;
  });

  doc.y += 8;
}

function drawTagList(doc: PDFKit.PDFDocument, tags: string[], maxWidth: number): void {
  let tagX = doc.page.margins.left;
  const startY = doc.y;
  let currentY = startY;

  tags.forEach((tag) => {
    const tagWidth = doc.font("Helvetica").fontSize(8).widthOfString(tag) + 16;
    const tagHeight = 18;

    if (tagX + tagWidth > doc.page.margins.left + maxWidth) {
      tagX = doc.page.margins.left;
      currentY += tagHeight + 4;
    }

    doc
      .roundedRect(tagX, currentY, tagWidth, tagHeight, 9)
      .fill(COLORS.mist);

    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(COLORS.charcoal)
      .text(tag, tagX + 8, currentY + 4, { lineBreak: false });

    tagX += tagWidth + 6;
  });

  doc.y = currentY + 22;
}

function drawComplianceRow(doc: PDFKit.PDFDocument, detail: ComplianceDetail, width: number): void {
  const rowY = doc.y;
  const iconSize = 8;

  // Status indicator circle
  const statusColor =
    detail.status === "compliant" ? COLORS.successGreen :
    detail.status === "warning" ? COLORS.warningAmber :
    COLORS.errorRed;

  doc.circle(doc.page.margins.left + 4, rowY + 5, iconSize / 2).fill(statusColor);

  // Status text
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(COLORS.ink)
    .text(detail.message, doc.page.margins.left + 16, rowY, { width: width - 16 });

  doc.y = rowY + 16;
}

function checkPageBreak(doc: PDFKit.PDFDocument, requiredSpace: number): void {
  const availableSpace = doc.page.height - doc.page.margins.bottom - doc.y;
  if (availableSpace < requiredSpace) {
    doc.addPage();
  }
}

export async function generateProductPDF(
  product: Product,
  profile: Profile,
  baseUrl: string,
): Promise<Buffer> {
  const brandSlug = profile.brand_name.toLowerCase().replace(/\s+/g, "-");
  const passportUrl = `${baseUrl}/p/${brandSlug}/${product.slug}`;

  const qrCodeBuffer = await generateQRCodePNG(passportUrl);

  return generateCompliancePDF({
    product,
    profile,
    passportUrl,
    qrCodeBuffer,
  });
}
