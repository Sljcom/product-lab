interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

interface SendEmailResult {
  success: boolean;
  error?: string;
}

export async function sendEmail({
  to,
  subject,
  html,
}: SendEmailParams): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return { success: false, error: "Email service not configured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL ?? "HobbyHub <noreply@hobbyhub.example.com>",
        to: [to],
        subject,
        html,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Resend API error:", response.status, errorBody);
      return { success: false, error: `Email delivery failed: ${response.status}` };
    }

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Failed to send email:", message);
    return { success: false, error: message };
  }
}

export async function sendWelcomeEmail(
  to: string,
  userName: string
): Promise<SendEmailResult> {
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 0;">
      <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 16px;">
        Welcome to HobbyHub!
      </h1>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 16px;">
        Hi ${userName},
      </p>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 16px;">
        Thanks for joining HobbyHub! You can now create hobby groups, organize
        events, and connect with people who share your interests.
      </p>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px;">
        Here are a few things you can do to get started:
      </p>
      <ul style="font-size: 16px; line-height: 1.8; color: #4b5563; margin: 0 0 24px; padding-left: 20px;">
        <li>Browse existing groups and join ones that interest you</li>
        <li>Create your own group and invite friends</li>
        <li>Set up recurring events for your group</li>
      </ul>
      <a href="${process.env.NEXT_PUBLIC_APP_URL ?? "https://hobbyhub.example.com"}/groups"
         style="display: inline-block; background-color: #2563eb; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600;">
        Browse Groups
      </a>
      <p style="font-size: 14px; line-height: 1.6; color: #9ca3af; margin: 32px 0 0;">
        — The HobbyHub Team
      </p>
    </div>
  `;

  return sendEmail({
    to,
    subject: "Welcome to HobbyHub!",
    html,
  });
}

export async function sendRsvpConfirmation(
  to: string,
  userName: string,
  eventTitle: string,
  eventDate: string,
  eventLocation: string | null,
  rsvpStatus: "going" | "maybe"
): Promise<SendEmailResult> {
  const statusLabel = rsvpStatus === "going" ? "Going" : "Maybe";
  const statusColor = rsvpStatus === "going" ? "#059669" : "#d97706";

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 0;">
      <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 16px;">
        RSVP Confirmed
      </h1>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 16px;">
        Hi ${userName},
      </p>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px;">
        Your RSVP has been recorded. Here are the details:
      </p>
      <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 0 0 24px;">
        <p style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 8px;">
          ${eventTitle}
        </p>
        <p style="font-size: 14px; color: #6b7280; margin: 0 0 4px;">
          ${eventDate}
        </p>
        ${eventLocation ? `<p style="font-size: 14px; color: #6b7280; margin: 0 0 12px;">${eventLocation}</p>` : ""}
        <span style="display: inline-block; background-color: ${statusColor}; color: #ffffff; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600;">
          ${statusLabel}
        </span>
      </div>
      <p style="font-size: 14px; line-height: 1.6; color: #9ca3af; margin: 0;">
        You can update your RSVP anytime from the event page.
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #9ca3af; margin: 16px 0 0;">
        — The HobbyHub Team
      </p>
    </div>
  `;

  return sendEmail({
    to,
    subject: `RSVP Confirmed: ${eventTitle}`,
    html,
  });
}

export async function sendEventReminder(
  to: string,
  userName: string,
  eventTitle: string,
  eventDate: string,
  eventLocation: string | null,
  groupName: string
): Promise<SendEmailResult> {
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 0;">
      <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 16px;">
        Event Reminder
      </h1>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 16px;">
        Hi ${userName},
      </p>
      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px;">
        This is a reminder that an event you RSVP'd to is coming up soon:
      </p>
      <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 0 0 24px;">
        <p style="font-size: 18px; font-weight: 600; color: #111827; margin: 0 0 4px;">
          ${eventTitle}
        </p>
        <p style="font-size: 14px; color: #6b7280; margin: 0 0 4px;">
          ${groupName}
        </p>
        <p style="font-size: 14px; color: #6b7280; margin: 0 0 4px;">
          ${eventDate}
        </p>
        ${eventLocation ? `<p style="font-size: 14px; color: #6b7280; margin: 0;">${eventLocation}</p>` : ""}
      </div>
      <p style="font-size: 14px; line-height: 1.6; color: #6b7280; margin: 0 0 16px;">
        Need to change your plans? You can update your RSVP from the event page.
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #9ca3af; margin: 0;">
        — The HobbyHub Team
      </p>
    </div>
  `;

  return sendEmail({
    to,
    subject: `Reminder: ${eventTitle} is coming up`,
    html,
  });
}
