import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

async function getAuthenticatedUser(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) return null;

  const supabase = createAdminClient();
  const { data: { user }, error } = await supabase.auth.getUser(
    authHeader.replace("Bearer ", "")
  );

  if (error || !user) return null;
  return user;
}

// GET /api/account — Export user data (GDPR)
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = createAdminClient();

    const [designs, orders, aiUsage] = await Promise.all([
      supabase.from("designs").select("*").eq("user_id", user.id),
      supabase.from("orders").select("*, items:order_items(*)").eq("user_id", user.id),
      supabase.from("ai_usage").select("*").eq("user_id", user.id),
    ]);

    const exportData = {
      exportDate: new Date().toISOString(),
      user: {
        id: user.id,
        email: user.email,
        created_at: user.created_at,
      },
      designs: designs.data ?? [],
      orders: orders.data ?? [],
      aiUsage: aiUsage.data ?? [],
    };

    return NextResponse.json(exportData, {
      headers: {
        "Content-Disposition": `attachment; filename="mymerchmaker-data-${Date.now()}.json"`,
      },
    });
  } catch (error) {
    console.error("Data export error:", error);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}

// DELETE /api/account — Delete account and all data (GDPR)
export async function DELETE(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const supabase = createAdminClient();

    // Delete user data in order respecting foreign keys
    await supabase.from("ai_usage").delete().eq("user_id", user.id);
    await supabase.from("designs").delete().eq("user_id", user.id);
    // Orders are kept for business records — user_id is set to null via ON DELETE SET NULL
    // Delete the authenticated user's own account
    await supabase.auth.admin.deleteUser(user.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Account deletion error:", error);
    return NextResponse.json({ error: "Deletion failed" }, { status: 500 });
  }
}
