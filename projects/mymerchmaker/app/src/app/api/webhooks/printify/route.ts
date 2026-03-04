import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

interface PrintifyWebhookPayload {
  type: string;
  resource: {
    id: string;
    status: string;
    tracking_number?: string;
    tracking_url?: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret (Printify sends a shared secret in the header)
    const webhookSecret = request.headers.get("x-pfy-signature");
    const expectedSecret = process.env.PRINTIFY_WEBHOOK_SECRET;

    if (expectedSecret && webhookSecret !== expectedSecret) {
      console.error("Printify webhook: invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const body = (await request.json()) as PrintifyWebhookPayload;

    const supabase = createServerClient();

    if (body.type === "order:status-changed") {
      const printifyStatus = body.resource.status;

      const statusMap: Record<string, string> = {
        "on-hold": "submitted",
        "in-production": "printing",
        "has-issues": "printing",
        "shipping": "shipped",
        "delivered": "delivered",
      };

      const newStatus = statusMap[printifyStatus];
      if (newStatus) {
        await supabase
          .from("orders")
          .update({
            status: newStatus,
            updated_at: new Date().toISOString(),
          })
          .eq("printify_order", body.resource.id);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Printify webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
