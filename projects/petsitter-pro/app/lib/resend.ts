import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendInvoiceEmail({
  to,
  clientName,
  sitterName,
  total,
  invoiceUrl,
}: {
  to: string;
  clientName: string;
  sitterName: string;
  total: number;
  invoiceUrl: string;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: `Invoice from ${sitterName} — $${total.toFixed(2)}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h2 style="color: #2D8C7C;">Invoice from ${sitterName}</h2>
        <p>Hi ${clientName},</p>
        <p>You have a new invoice for <strong>$${total.toFixed(2)}</strong> from ${sitterName}.</p>
        <p>
          <a href="${invoiceUrl}" style="display:inline-block;background:#2D8C7C;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">
            View & Pay Invoice
          </a>
        </p>
        <p style="color: #6B6560; font-size: 14px;">If you have questions, please contact ${sitterName} directly.</p>
      </div>
    `,
  });
}

export async function sendVisitReportEmail({
  to,
  clientName,
  petName,
  sitterName,
  reportUrl,
}: {
  to: string;
  clientName: string;
  petName: string;
  sitterName: string;
  reportUrl: string;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: `${petName}'s visit report from ${sitterName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h2 style="color: #2D8C7C;">Visit Report for ${petName}</h2>
        <p>Hi ${clientName},</p>
        <p>${sitterName} just finished a visit with ${petName} and shared a report card for you.</p>
        <p>
          <a href="${reportUrl}" style="display:inline-block;background:#2D8C7C;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;">
            View Report Card
          </a>
        </p>
      </div>
    `,
  });
}
