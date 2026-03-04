"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  addPotluckItemSchema,
  claimPotluckItemSchema,
  unclaimPotluckItemSchema,
} from "@/validators/potluck";

export async function addPotluckItem(input: { event_id: string; item_name: string }) {
  const result = addPotluckItemSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("potluck_items").insert({
    event_id: result.data.event_id,
    item_name: result.data.item_name,
  });

  if (error) {
    return { error: { _form: ["Failed to add item"] } };
  }

  revalidatePath("/");
  return { success: true };
}

export async function claimPotluckItem(input: {
  item_id: string;
  guest_name: string;
}) {
  const result = claimPotluckItemSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();

  // Check if already claimed
  const { data: item } = await supabase
    .from("potluck_items")
    .select("claimed_by")
    .eq("id", result.data.item_id)
    .single();

  if (item?.claimed_by) {
    return { error: { _form: ["Item already claimed"] } };
  }

  const { error } = await supabase
    .from("potluck_items")
    .update({
      claimed_by: result.data.guest_name,
      claimed_at: new Date().toISOString(),
    })
    .eq("id", result.data.item_id);

  if (error) {
    return { error: { _form: ["Failed to claim item"] } };
  }

  revalidatePath("/");
  return { success: true };
}

export async function unclaimPotluckItem(input: { item_id: string }) {
  const result = unclaimPotluckItemSchema.safeParse(input);
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("potluck_items")
    .update({ claimed_by: null, claimed_at: null })
    .eq("id", result.data.item_id);

  if (error) {
    return { error: { _form: ["Failed to unclaim item"] } };
  }

  revalidatePath("/");
  return { success: true };
}

export async function deletePotluckItem(itemId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("potluck_items")
    .delete()
    .eq("id", itemId);

  if (error) {
    return { error: "Failed to delete item" };
  }

  revalidatePath("/");
  return { success: true };
}
