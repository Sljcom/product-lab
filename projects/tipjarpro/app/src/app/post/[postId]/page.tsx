import { redirect } from "next/navigation";
import Link from "next/link";
import { createServiceClient } from "@/lib/supabase/server";
import { ArrowLeft, Lock } from "lucide-react";
import { createHmac } from "crypto";
import type { Metadata } from "next";

interface PostPageProps {
  params: Promise<{ postId: string }>;
  searchParams: Promise<{ token?: string }>;
}

function verifyToken(token: string, postId: string, email: string): boolean {
  const [random, sig] = token.split(".");
  if (!random || !sig) return false;

  const secret = process.env.MAGIC_LINK_SECRET ?? "dev-secret";
  const payload = `${postId}:${email}:${random}`;
  const expected = createHmac("sha256", secret).update(payload).digest("hex");
  return sig === expected;
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { postId } = await params;
  const supabase = createServiceClient();
  const { data: post } = await supabase
    .from("posts")
    .select("title")
    .eq("id", postId)
    .single();

  return {
    title: post?.title ?? "Supporter Post",
    robots: "noindex",
  };
}

export default async function PostPage({ params, searchParams }: PostPageProps) {
  const { postId } = await params;
  const { token } = await searchParams;

  const supabase = createServiceClient();

  const { data: post } = await supabase
    .from("posts")
    .select("id, title, body, visibility, published_at, creator_id, creators(display_name, slug)")
    .eq("id", postId)
    .not("published_at", "is", null)
    .single();

  if (!post) {
    redirect("/");
  }

  // Public posts — show freely
  if (post.visibility === "public") {
    const creator = (post.creators as unknown) as { display_name: string; slug: string } | null;
    return <PostView post={post} creator={creator} />;
  }

  // Gated content — validate magic link token
  if (!token) {
    return <AccessRequired postId={postId} creatorSlug={((post.creators as unknown) as { slug: string } | null)?.slug} />;
  }

  // Find access token in DB
  const { data: accessToken } = await supabase
    .from("post_access_tokens")
    .select("supporter_email, expires_at")
    .eq("post_id", postId)
    .eq("token", token)
    .gt("expires_at", new Date().toISOString())
    .single();

  if (!accessToken) {
    return <AccessRequired postId={postId} expired creatorSlug={((post.creators as unknown) as { slug: string } | null)?.slug} />;
  }

  // Extra HMAC verification
  if (!verifyToken(token, postId, accessToken.supporter_email)) {
    return <AccessRequired postId={postId} expired creatorSlug={((post.creators as unknown) as { slug: string } | null)?.slug} />;
  }

  const creator = (post.creators as unknown) as { display_name: string; slug: string } | null;
  return <PostView post={post} creator={creator} />;
}

interface PostData {
  id: string;
  title: string;
  body: string;
  published_at: string | null;
  visibility: string;
}

function PostView({
  post,
  creator,
}: {
  post: PostData;
  creator: { display_name: string; slug: string } | null;
}) {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="mx-auto max-w-2xl">
        {creator && (
          <Link
            href={`/${creator.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {creator.display_name}&apos;s page
          </Link>
        )}

        <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-8 pt-8 pb-6 border-b border-slate-100">
            {post.published_at && (
              <p className="text-xs text-slate-400 mb-2 uppercase tracking-wide">
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            )}
            <h1 className="font-display text-3xl font-bold text-slate-900">
              {post.title}
            </h1>
          </div>

          <div
            className="px-8 py-8 prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />
        </article>

        <p className="text-center text-xs text-slate-400 mt-8">
          Powered by{" "}
          <Link href="/" className="text-indigo-500 hover:text-indigo-600 font-medium">
            TipJar Pro
          </Link>
        </p>
      </div>
    </main>
  );
}

function AccessRequired({
  postId: _postId,
  expired = false,
  creatorSlug,
}: {
  postId: string;
  expired?: boolean;
  creatorSlug?: string;
}) {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
          <Lock className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-3">
          {expired ? "Link expired" : "Supporter-only content"}
        </h1>
        <p className="text-slate-600 mb-6">
          {expired
            ? "This access link has expired. Request a new one from the creator's page."
            : "This post is exclusive to supporters. Support the creator to get access."}
        </p>
        {creatorSlug && (
          <Link
            href={`/${creatorSlug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            View creator&apos;s page
          </Link>
        )}
      </div>
    </main>
  );
}
