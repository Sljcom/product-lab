import jsPDF from "jspdf";
import type { Story, StoryNode } from "@/types/story";

// Colors from design system
const COLORS = {
  parchment: [253, 246, 227] as [number, number, number],
  cream: [250, 240, 208] as [number, number, number],
  inkwell: [28, 16, 8] as [number, number, number],
  sepia: [107, 66, 38] as [number, number, number],
  amberStory: [217, 119, 6] as [number, number, number],
  aged: [232, 213, 183] as [number, number, number],
  forest: [45, 106, 79] as [number, number, number],
  adventure: [30, 58, 95] as [number, number, number],
};

function drawDecorativeBorder(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number
) {
  // Outer border
  doc.setDrawColor(...COLORS.amberStory);
  doc.setLineWidth(0.5);
  doc.rect(x, y, w, h);
  // Inner border (inset by 3mm)
  doc.setDrawColor(...COLORS.aged);
  doc.setLineWidth(0.3);
  doc.rect(x + 3, y + 3, w - 6, h - 6);

  // Corner decorations (simple dots)
  doc.setFillColor(...COLORS.amberStory);
  const corners: Array<[number, number]> = [
    [x + 3, y + 3],
    [x + w - 3, y + 3],
    [x + 3, y + h - 3],
    [x + w - 3, y + h - 3],
  ];
  corners.forEach(([cx, cy]) => {
    doc.circle(cx, cy, 0.8, "F");
  });
}

function drawCoverPage(
  doc: jsPDF,
  story: Story,
  authorName: string,
  isPro: boolean
) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(...COLORS.parchment);
  doc.rect(0, 0, pageW, pageH, "F");

  // Decorative border
  drawDecorativeBorder(doc, 8, 8, pageW - 16, pageH - 16);

  // Open book SVG-like decoration (drawn with lines)
  const bookY = pageH * 0.28;
  const bookW = 40;
  const bookH = 28;
  const bookX = (pageW - bookW) / 2;

  doc.setFillColor(...COLORS.cream);
  doc.setDrawColor(...COLORS.aged);
  doc.setLineWidth(0.4);

  // Left page
  doc.roundedRect(bookX, bookY, bookW / 2 - 1, bookH, 1, 1, "FD");
  // Right page
  doc.roundedRect(bookX + bookW / 2 + 1, bookY, bookW / 2 - 1, bookH, 1, 1, "FD");

  // Spine
  doc.setFillColor(...COLORS.amberStory);
  doc.rect(bookX + bookW / 2 - 1, bookY, 2, bookH, "F");

  // Lines on pages (simulating text)
  doc.setDrawColor(...COLORS.aged);
  doc.setLineWidth(0.2);
  for (let i = 0; i < 4; i++) {
    const lineY = bookY + 5 + i * 5;
    doc.line(bookX + 3, lineY, bookX + bookW / 2 - 3, lineY);
    doc.line(bookX + bookW / 2 + 3, lineY, bookX + bookW - 3, lineY);
  }

  // Branching paths above the book
  doc.setDrawColor(...COLORS.amberStory);
  doc.setLineWidth(0.6);
  const branchX = pageW / 2;
  const branchStartY = bookY - 2;
  // Left branch
  doc.line(branchX, branchStartY, branchX - 10, branchStartY - 12);
  doc.line(branchX - 10, branchStartY - 12, branchX - 16, branchStartY - 20);
  doc.line(branchX - 10, branchStartY - 12, branchX - 6, branchStartY - 22);
  // Right branch
  doc.line(branchX, branchStartY, branchX + 10, branchStartY - 12);
  doc.line(branchX + 10, branchStartY - 12, branchX + 16, branchStartY - 20);
  doc.line(branchX + 10, branchStartY - 12, branchX + 6, branchStartY - 22);

  // Dots at branch ends
  doc.setFillColor(...COLORS.amberStory);
  const dots: Array<[number, number]> = [
    [branchX - 16, branchStartY - 20],
    [branchX - 6, branchStartY - 22],
    [branchX + 16, branchStartY - 20],
    [branchX + 6, branchStartY - 22],
  ];
  dots.forEach(([dx, dy]) => doc.circle(dx, dy, 1.2, "F"));

  // Story title
  const titleY = pageH * 0.55;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.inkwell);
  const titleLines = doc.splitTextToSize(story.title, pageW - 40) as string[];
  doc.text(titleLines, pageW / 2, titleY, { align: "center" });

  // Decorative rule
  const ruleY = titleY + titleLines.length * 9 + 4;
  doc.setDrawColor(...COLORS.amberStory);
  doc.setLineWidth(0.5);
  doc.line(pageW / 2 - 20, ruleY, pageW / 2 + 20, ruleY);

  // Author line
  if (authorName) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.sepia);
    doc.text(`A story by ${authorName}`, pageW / 2, ruleY + 8, {
      align: "center",
    });
  }

  // StoryDeck watermark (free tier)
  if (!isPro) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.aged);
    doc.text("Made with StoryDeck", pageW / 2, pageH - 14, { align: "center" });
  }
}

function drawScenePage(
  doc: jsPDF,
  node: StoryNode,
  pageNum: number,
  totalPages: number,
  isPro: boolean
) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(...COLORS.parchment);
  doc.rect(0, 0, pageW, pageH, "F");

  // Top page number
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.sepia);
  doc.text(`${pageNum} / ${totalPages}`, pageW / 2, 12, { align: "center" });

  // Thin rule below page number
  doc.setDrawColor(...COLORS.aged);
  doc.setLineWidth(0.3);
  doc.line(15, 14, pageW - 15, 14);

  // Scene content
  const contentX = 16;
  const contentY = 22;
  const contentW = pageW - 32;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.inkwell);
  const contentLines = doc.splitTextToSize(
    node.content || "[Scene not yet written]",
    contentW
  ) as string[];
  doc.text(contentLines, contentX, contentY, { lineHeightFactor: 1.6 });

  // Choice buttons (if not leaf)
  if (!node.is_leaf && (node.choice_a_label || node.choice_b_label)) {
    const choicesY = Math.min(contentY + contentLines.length * 7.5 + 14, pageH - 50);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.sepia);
    doc.text("What happens next?", contentX, choicesY);

    let choiceY = choicesY + 6;
    if (node.choice_a_label) {
      doc.setFillColor(...COLORS.cream);
      doc.setDrawColor(...COLORS.forest);
      doc.setLineWidth(0.4);
      doc.roundedRect(contentX, choiceY, contentW, 10, 2, 2, "FD");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.forest);
      doc.text(node.choice_a_label, contentX + 4, choiceY + 6.5);
      choiceY += 13;
    }

    if (node.choice_b_label) {
      doc.setFillColor(...COLORS.cream);
      doc.setDrawColor(...COLORS.adventure);
      doc.setLineWidth(0.4);
      doc.roundedRect(contentX, choiceY, contentW, 10, 2, 2, "FD");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.adventure);
      doc.text(node.choice_b_label, contentX + 4, choiceY + 6.5);
    }
  }

  // Leaf node — "The End" marker
  if (node.is_leaf) {
    const endY = Math.min(contentY + contentLines.length * 7.5 + 18, pageH - 30);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.sepia);
    doc.text("~ The End ~", pageW / 2, endY, { align: "center" });
  }

  // Bottom watermark (free)
  if (!isPro) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.aged);
    doc.text("Made with StoryDeck", pageW / 2, pageH - 6, { align: "center" });
  }
}

function drawBackCover(doc: jsPDF, isPro: boolean) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  doc.setFillColor(...COLORS.cream);
  doc.rect(0, 0, pageW, pageH, "F");

  drawDecorativeBorder(doc, 8, 8, pageW - 16, pageH - 16);

  // Stacked book illustration (simple geometric)
  const centerX = pageW / 2;
  const baseY = pageH * 0.45;

  // Bottom book (largest)
  doc.setFillColor(...COLORS.adventure);
  doc.roundedRect(centerX - 22, baseY, 44, 8, 2, 2, "F");
  // Middle book
  doc.setFillColor(...COLORS.forest);
  doc.roundedRect(centerX - 18, baseY - 9, 36, 8, 2, 2, "F");
  // Top book
  doc.setFillColor(...COLORS.amberStory);
  doc.roundedRect(centerX - 14, baseY - 18, 28, 8, 2, 2, "F");

  // Spine details
  doc.setFillColor(...COLORS.parchment);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6);
  doc.setTextColor(255, 255, 255);

  if (!isPro) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.sepia);
    doc.text("Made with StoryDeck", centerX, baseY + 22, { align: "center" });
    doc.setFontSize(7);
    doc.text("storydeck.app", centerX, baseY + 30, { align: "center" });
  } else {
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.sepia);
    doc.text("A family story, handcrafted with love.", centerX, baseY + 22, {
      align: "center",
    });
  }
}

export interface GeneratePDFOptions {
  story: Story;
  nodes: StoryNode[];
  authorName: string;
  isPro: boolean;
}

export async function generateStoryPDF({
  story,
  nodes,
  authorName,
  isPro,
}: GeneratePDFOptions): Promise<void> {
  // A5 in mm: 148 x 210
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5",
  });

  // Cover page
  drawCoverPage(doc, story, authorName, isPro);

  // Story scenes — collect all nodes in breadth-first order
  // (show the opening and all scenes, not just one path)
  const openingNode = nodes.find((n) => n.id === story.opening_scene_id);
  if (!openingNode) {
    doc.save(`${story.title}.pdf`);
    return;
  }

  // BFS order
  const queue: StoryNode[] = [openingNode];
  const visited = new Set<string>();
  const orderedNodes: StoryNode[] = [];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current.id)) continue;
    visited.add(current.id);
    orderedNodes.push(current);

    const children = nodes.filter((n) => n.parent_node_id === current.id);
    children.sort((a, b) => (a.parent_choice_index ?? 0) - (b.parent_choice_index ?? 0));
    queue.push(...children);
  }

  const totalScenePages = orderedNodes.length;

  orderedNodes.forEach((node, idx) => {
    doc.addPage("a5", "portrait");
    drawScenePage(doc, node, idx + 1, totalScenePages, isPro);
  });

  // Back cover
  doc.addPage("a5", "portrait");
  drawBackCover(doc, isPro);

  // Save
  const filename = `${story.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}-storydeck.pdf`;
  doc.save(filename);
}
