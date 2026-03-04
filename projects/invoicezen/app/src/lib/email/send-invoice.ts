import { Resend } from "resend";
import type { InvoiceWithItems, Profile } from "@/types/database";
import { generateInvoicePDF } from "@/lib/pdf/generate";

const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.RESEND_FROM_EMAIL ?? "invoices@invoicezen.app";

export async function sendInvoiceEmail(
  invoice: InvoiceWithItems,
  profile: Profile,
  recipientEmail: string,
  message?: string
) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const publicUrl = `${appUrl}/i/${invoice.public_token}`;

  const pdfBuffer = await generateInvoicePDF(invoice, profile);

  const { error } = await resend.emails.send({
    from: `${profile.business_name} <${fromEmail}>`,
    to: recipientEmail,
    subject: `Invoice ${invoice.invoice_number} from ${profile.business_name}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #111827; margin-bottom: 8px;">Invoice ${invoice.invoice_number}</h2>
        <p style="color: #6B7280; margin-bottom: 24px;">
          From ${profile.business_name}
        </p>

        ${message ? `<p style="color: #374151; margin-bottom: 24px;">${message}</p>` : ""}

        <div style="background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="color: #6B7280; font-size: 14px; padding: 4px 0;">Amount Due</td>
              <td style="text-align: right; font-weight: 700; font-size: 20px; color: #111827;">
                ${new Intl.NumberFormat("en-US", { style: "currency", currency: invoice.currency }).format(invoice.total)}
              </td>
            </tr>
            <tr>
              <td style="color: #6B7280; font-size: 14px; padding: 4px 0;">Due Date</td>
              <td style="text-align: right; color: #111827; font-size: 14px;">
                ${new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(new Date(invoice.due_date))}
              </td>
            </tr>
            ${invoice.payment_terms ? `
            <tr>
              <td style="color: #6B7280; font-size: 14px; padding: 4px 0;">Terms</td>
              <td style="text-align: right; color: #111827; font-size: 14px;">${invoice.payment_terms}</td>
            </tr>` : ""}
          </table>
        </div>

        <a href="${publicUrl}" style="display: inline-block; background: #4338CA; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">
          View Invoice
        </a>

        <p style="color: #9CA3AF; font-size: 12px; margin-top: 32px;">
          PDF attached. You can also <a href="${publicUrl}" style="color: #4338CA;">view this invoice online</a>.
        </p>
      </div>
    `,
    attachments: [
      {
        filename: `${invoice.invoice_number}.pdf`,
        content: pdfBuffer.toString("base64"),
      },
    ],
  });

  if (error) {
    throw new Error(error.message);
  }
}
