const RESEND_API_KEY = process.env.RESEND_API_KEY;
const DEMO_MODE = process.env.DEMO_MODE === 'true';

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(payload: EmailPayload): Promise<void> {
  if (DEMO_MODE || !RESEND_API_KEY) {
    console.log('[DEMO_MODE] Email would be sent:', {
      to: payload.to,
      subject: payload.subject,
    });
    return;
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'RentRadar <noreply@rentRadar.app>',
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    console.error('Failed to send email:', error);
  }
}

export function reviewApprovedEmail(reviewId: string, propertyAddress: string): EmailPayload {
  return {
    to: '',
    subject: `Your RentRadar review is now live`,
    html: `
      <h2>Your review is live!</h2>
      <p>Your review for <strong>${propertyAddress}</strong> has been approved and is now visible on RentRadar.</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/property/${reviewId}">View your review</a></p>
    `,
  };
}
