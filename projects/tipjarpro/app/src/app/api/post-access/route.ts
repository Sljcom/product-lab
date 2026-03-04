import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { resend } from "@/lib/resend";
import { z } from "zod";
import { randomBytes, createHmac } from "crypto";

const schema = z.object({
  post_id: z.string().uuid(),
  email: z.string().email(),
});

function generateMagicToken(postId: string, email: string): string {
  const random = randomBytes(16).toString("hex");
  const secret = process.env.MAGIC_LINK_SECRET ?? "dev-secret";
  const payload = `${postId}:${email}:${random}`;
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return `${random}.${sig}`;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { post_id, email } = parsed.data;
  const supabase = createServiceClient();

  // Verify post exists and is gated
  const { data: post } = await supabase
    .from("posts")
    .select("id, title, visibility, creator_id, creators(display_name, slug)")
    .eq("id", post_id)
    .not("published_at", "is", null)
    .single();

  if (!post || post.visibility === "public") {
    return NextResponse.json({ error: "Post not found or not gated" }, { status: 404 });
  }

  // Verify user has an active subscription to this creator
  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("id")
    .eq("creator_id", post.creator_id)
    .eq("supporter_email", email.toLowerCase())
    .eq("status", "active")
    .single();

  if (!subscription) {
    return NextResponse.json(
      { error: "No active subscription found for this email" },
      { status: 403 }
    );
  }

  // Generate magic link token
  const token = generateMagicToken(post_id, email.toLowerCase());
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

  // Delete any existing tokens for this post+email
  await supabase
    .from("post_access_tokens")
    .delete()
    .eq("post_id", post_id)
    .eq("supporter_email", email.toLowerCase());

  // Save new token
  await supabase.from("post_access_tokens").insert({
    post_id,
    supporter_email: email.toLowerCase(),
    token,
    expires_at: expiresAt.toISOString(),
  });

  const creator = (post.creators as unknown) as { display_name: string; slug: string } | null;
  const postUrl = `${process.env.NEXT_PUBLIC_APP_URL}/post/${post_id}?token=${token}`;

  // Send magic link email
  if (process.env.RESEND_API_KEY) {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "noreply@tipjar.pro",
      to: email,
      subject: `Access link: "${post.title}" by ${creator?.display_name ?? "Creator"}`,
      html: `
        <div style="font-family: sans-serif; max-width: 520px; margin: 0 auto;">
          <h2>Here's your access link</h2>
          <p>You requested access to <strong>"${post.title}"</strong> by ${creator?.display_name ?? "a creator"} you support.</p>
          <p><a href="${postUrl}" style="background:#4F46E5;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block;font-weight:600;">Read Post</a></p>
          <p style="color:#94A3B8;font-size:12px;">This link is valid for 30 days. If you didn't request this, ignore this email.</p>
        </div>
      `,
    });
  }

  return NextResponse.json({ success: true });
}
