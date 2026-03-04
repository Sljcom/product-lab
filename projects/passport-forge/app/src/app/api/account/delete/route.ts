import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function DELETE() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = createAdminClient();

  // Delete in order respecting foreign keys
  await adminClient.from("scans").delete().in(
    "product_id",
    (await adminClient.from("products").select("id").eq("profile_id", user.id)).data?.map((p) => p.id) ?? [],
  );
  await adminClient.from("subscriptions").delete().eq("profile_id", user.id);
  await adminClient.from("products").delete().eq("profile_id", user.id);
  await adminClient.from("profiles").delete().eq("id", user.id);

  // Delete storage files
  const { data: photos } = await adminClient.storage.from("product-photos").list(user.id);
  if (photos && photos.length > 0) {
    await adminClient.storage.from("product-photos").remove(photos.map((f) => `${user.id}/${f.name}`));
  }

  const { data: logos } = await adminClient.storage.from("brand-logos").list(user.id);
  if (logos && logos.length > 0) {
    await adminClient.storage.from("brand-logos").remove(logos.map((f) => `${user.id}/${f.name}`));
  }

  // Delete auth user
  await adminClient.auth.admin.deleteUser(user.id);

  return NextResponse.json({ success: true });
}
