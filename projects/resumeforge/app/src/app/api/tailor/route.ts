import { NextResponse } from "next/server";
import { tailorRequestSchema } from "@/validations/tailoring";
import { extractJobKeywords, flattenKeywords } from "@/lib/ai/keywords";
import { calculateMatchScore } from "@/lib/ai/score";
import { tailorResume } from "@/lib/ai/tailor";
import { createAdminClient } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { FREE_TIER_LIMIT } from "@/types/tailoring";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = tailorRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { resumeText, jobDescription, sessionToken } = parsed.data;

    // Check auth and usage limits
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user && sessionToken) {
      // Anonymous user — check free tier limits
      const admin = createAdminClient();
      const now = new Date();
      const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

      const { data: usage } = await admin
        .from("anonymous_usage")
        .select("use_count")
        .eq("session_token", sessionToken)
        .eq("month", month)
        .single();

      const currentCount = usage?.use_count ?? 0;
      if (currentCount >= FREE_TIER_LIMIT) {
        return NextResponse.json(
          { error: "Free tier limit reached. Sign up for Pro for unlimited tailorings." },
          { status: 403 }
        );
      }

      // Increment usage
      if (usage) {
        await admin
          .from("anonymous_usage")
          .update({ use_count: currentCount + 1 })
          .eq("session_token", sessionToken)
          .eq("month", month);
      } else {
        await admin.from("anonymous_usage").insert({
          session_token: sessionToken,
          month,
          use_count: 1,
        });
      }
    } else if (user) {
      // Check if user is on free tier
      const { data: profile } = await supabase
        .from("profiles")
        .select("subscription, free_uses_count, free_uses_reset")
        .eq("id", user.id)
        .single();

      if (profile && !profile.subscription.startsWith("pro_")) {
        const resetDate = new Date(profile.free_uses_reset);
        const now = new Date();
        let count = profile.free_uses_count;

        // Reset monthly counter
        if (now.getMonth() !== resetDate.getMonth() || now.getFullYear() !== resetDate.getFullYear()) {
          count = 0;
        }

        if (count >= FREE_TIER_LIMIT) {
          return NextResponse.json(
            { error: "Free tier limit reached. Upgrade to Pro for unlimited tailorings." },
            { status: 403 }
          );
        }

        await supabase
          .from("profiles")
          .update({
            free_uses_count: count + 1,
            free_uses_reset: now.toISOString(),
            updated_at: now.toISOString(),
          })
          .eq("id", user.id);
      }
    }

    // Step 1: Extract JD keywords
    const jdKeywords = await extractJobKeywords(jobDescription);
    const allKeywords = flattenKeywords(jdKeywords);

    // Step 2: Calculate original match score
    const originalMatch = calculateMatchScore(resumeText, allKeywords);

    // Step 3: Tailor the resume
    const { tailoredText, addedKeywords } = await tailorResume(
      resumeText,
      jdKeywords,
      originalMatch.keywords.missing
    );

    // Step 4: Calculate new match score
    const tailoredMatch = calculateMatchScore(tailoredText, allKeywords);

    // Update keywords with added info
    const keywords = {
      matched: tailoredMatch.keywords.matched,
      missing: tailoredMatch.keywords.missing,
      added: addedKeywords,
    };

    // Save tailoring record
    const admin = createAdminClient();
    await admin.from("tailorings").insert({
      user_id: user?.id ?? null,
      session_token: user ? null : (sessionToken ?? null),
      job_title: jdKeywords.jobTitle,
      company_name: jdKeywords.companyName,
      jd_text: jobDescription,
      original_score: originalMatch.score,
      tailored_score: tailoredMatch.score,
      original_text: resumeText,
      tailored_text: tailoredText,
      keywords,
    });

    return NextResponse.json({
      tailoredText,
      originalScore: originalMatch.score,
      tailoredScore: tailoredMatch.score,
      keywords,
      jobTitle: jdKeywords.jobTitle,
      companyName: jdKeywords.companyName,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Tailoring failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
