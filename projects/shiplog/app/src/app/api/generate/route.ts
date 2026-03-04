import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";

const GenerateRequestSchema = z.object({
  projectId: z.string().uuid(),
  fromRef: z.string().optional(),
  toRef: z.string().optional(),
  branch: z.string().default("main"),
});

// POST /api/generate — AI changelog generation endpoint
// Production flow:
// 1. Validate user auth + project ownership
// 2. Fetch commits from GitHub API (Octokit) between fromRef..toRef
// 3. Send commit data to Claude API for categorized summarization
// 4. Return structured changelog entries

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = GenerateRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: parsed.error.issues },
        { status: 400 }
      );
    }

    // TODO: Authenticate user via Supabase session
    // const supabase = await createServerSupabaseClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // TODO: Verify project ownership and check generation quota

    // TODO: Fetch commits via GitHub API
    // const octokit = new Octokit({ auth: user.githubToken });
    // const commits = await octokit.repos.listCommits({ ... });

    // TODO: Call Claude API for summarization
    // const response = await anthropic.messages.create({
    //   model: 'claude-3-haiku-20240307',
    //   messages: [{ role: 'user', content: buildPrompt(commits) }],
    // });

    // Demo response
    const entries = [
      {
        category: "feature",
        title: "Added dark mode toggle to user settings",
        description:
          "Users can now switch between light and dark themes. Preference is persisted across sessions.",
        sourceType: "pr",
        sourceRef: "#142",
      },
      {
        category: "fix",
        title: "Fixed timezone handling in scheduled reports",
        description:
          "Reports now use the user's configured timezone instead of defaulting to UTC.",
        sourceType: "commit",
        sourceRef: "a1b2c3d",
      },
      {
        category: "improvement",
        title: "Reduced page load time by 40%",
        description:
          "Lazy-loaded heavy components and optimized image loading for faster initial render.",
        sourceType: "pr",
        sourceRef: "#138",
      },
    ];

    return NextResponse.json({
      entries,
      meta: {
        commitsAnalyzed: 23,
        prsAnalyzed: 5,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
