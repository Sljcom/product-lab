import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// POST /api/webhooks/github — GitHub webhook receiver
// Handles push events, tag creation, and PR merges
// Production: verify HMAC signature before processing

export async function POST(request: NextRequest) {
  const signature = request.headers.get("x-hub-signature-256");
  const event = request.headers.get("x-github-event");

  if (!signature || !event) {
    return NextResponse.json(
      { error: "Missing webhook headers" },
      { status: 400 }
    );
  }

  // TODO: Verify webhook signature with GITHUB_WEBHOOK_SECRET
  // const body = await request.text();
  // const isValid = verifySignature(body, signature, secret);

  try {
    const payload = await request.json();

    switch (event) {
      case "push": {
        const ref = payload.ref as string;
        const repo = payload.repository?.full_name as string;
        console.log(`[webhook] Push to ${repo} ref=${ref}`);
        // TODO: Check if auto-generation is enabled for this repo
        break;
      }
      case "create": {
        const refType = payload.ref_type as string;
        if (refType === "tag") {
          const tag = payload.ref as string;
          console.log(`[webhook] New tag: ${tag}`);
          // TODO: Auto-generate changelog from previous tag
        }
        break;
      }
      case "pull_request": {
        const action = payload.action as string;
        const merged = payload.pull_request?.merged as boolean;
        if (action === "closed" && merged) {
          console.log(`[webhook] PR merged: ${payload.pull_request?.title}`);
          // TODO: Queue for next changelog generation
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process webhook" },
      { status: 500 }
    );
  }
}
