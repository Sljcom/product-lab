import { renderToBuffer } from "@react-pdf/renderer";
import { createElement } from "react";
import { ClassicTemplate } from "./templates/classic";
import type { InvoiceWithItems, Profile } from "@/types/database";

export async function generateInvoicePDF(
  invoice: InvoiceWithItems,
  profile: Profile
): Promise<Buffer> {
  const showBranding = profile.plan === "free";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const element = createElement(ClassicTemplate as any, {
    invoice,
    profile,
    showBranding,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const buffer = await renderToBuffer(element as any);
  return Buffer.from(buffer);
}
