import { Resend } from "resend";

let resendInstance: Resend | null = null;

export function getResend(): Resend {
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY!);
  }
  return resendInstance;
}

// Named export for convenience
export const resend = new Resend(process.env.RESEND_API_KEY ?? "re_placeholder");

export async function sendSupporterConfirmation({
  to,
  supporterName,
  creatorName,
  amount,
  isRecurring,
}: {
  to: string;
  supporterName: string | null;
  creatorName: string;
  amount: number;
  isRecurring: boolean;
}) {
  const resend = getResend();
  const name = supporterName ?? "Supporter";
  const subject = isRecurring
    ? `You're now supporting ${creatorName}`
    : `Thank you for supporting ${creatorName}!`;

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h1 style="color: #4F46E5; font-size: 24px; margin-bottom: 16px;">Thank you, ${name}!</h1>
        <p style="color: #334155; font-size: 16px; line-height: 1.6;">
          ${isRecurring
            ? `You're now a recurring supporter of <strong>${creatorName}</strong>. Your ${
                isRecurring ? "monthly" : "one-time"
              } support of <strong>$${(amount / 100).toFixed(2)}</strong> helps them keep creating.`
            : `Your tip of <strong>$${(amount / 100).toFixed(2)}</strong> to <strong>${creatorName}</strong> has been received!`
          }
        </p>
        <p style="color: #64748B; font-size: 14px;">
          Powered by <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="color: #4F46E5;">TipJar Pro</a>
        </p>
      </div>
    `,
  });
}

export async function sendCreatorNotification({
  to,
  creatorName,
  supporterName,
  amount,
  isRecurring,
}: {
  to: string;
  creatorName: string;
  supporterName: string | null;
  amount: number;
  isRecurring: boolean;
}) {
  const resend = getResend();
  const name = supporterName ?? "Someone";

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: isRecurring
      ? `New supporter: ${name} joined your page!`
      : `New tip: ${name} tipped you $${(amount / 100).toFixed(2)}!`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <h1 style="color: #4F46E5; font-size: 24px;">
          ${isRecurring ? "You have a new supporter!" : "You received a tip!"}
        </h1>
        <p style="color: #334155; font-size: 16px;">
          <strong>${name}</strong> ${
            isRecurring
              ? `subscribed to your page`
              : `tipped you <strong>$${(amount / 100).toFixed(2)}</strong>`
          }.
        </p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard"
           style="display: inline-block; background: #4F46E5; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 16px;">
          View Dashboard
        </a>
      </div>
    `,
  });
}

export async function sendMagicLink({
  to,
  creatorName,
  postTitle,
  magicUrl,
}: {
  to: string;
  creatorName: string;
  postTitle: string;
  magicUrl: string;
}) {
  const resend = getResend();

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject: `${creatorName} published: "${postTitle}"`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
        <p style="color: #64748B; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">
          Exclusive supporter content from ${creatorName}
        </p>
        <h1 style="color: #0F172A; font-size: 24px; margin: 8px 0 16px;">${postTitle}</h1>
        <a href="${magicUrl}"
           style="display: inline-block; background: #4F46E5; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px;">
          Read Post →
        </a>
        <p style="color: #94A3B8; font-size: 12px; margin-top: 24px;">
          This link is personal and expires in 30 days.
        </p>
      </div>
    `,
  });
}
