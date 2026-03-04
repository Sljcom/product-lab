import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { getPostBySlug, getAllSlugs, posts } from "@/lib/blog";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.metaDescription,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let tableRows: string[][] = [];
  let inTable = false;

  const getLine = (idx: number): string => lines[idx] ?? "";

  while (i < lines.length) {
    const line = getLine(i);

    // Table handling
    if (line.startsWith("|") && line.endsWith("|")) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      // Skip separator rows
      if (!/^\|[\s\-:|]+\|$/.test(line)) {
        const cells = line
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
        tableRows.push(cells);
      }
      i++;
      // Check if next line is NOT a table row — flush the table
      if (i >= lines.length || !getLine(i).startsWith("|")) {
        inTable = false;
        const header = tableRows[0] ?? [];
        const body = tableRows.slice(1);
        elements.push(
          <div key={`table-${i}`} className="overflow-x-auto my-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-cloud">
                  {header.map((cell, ci) => (
                    <th
                      key={ci}
                      className="text-left py-2 px-3 font-semibold text-ink"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri} className="border-b border-cloud">
                    {row.map((cell, ci) => (
                      <td key={ci} className="py-2 px-3 text-charcoal">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
      }
      continue;
    }

    // Heading ## or ###
    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${i}`}
          className="text-base font-semibold text-ink mt-8 mb-3"
        >
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${i}`}
          className="font-serif text-xl sm:text-2xl text-ink mt-10 mb-4"
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    // Unordered list
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && getLine(i).startsWith("- ")) {
        items.push(getLine(i).slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-1.5 my-4 ml-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-charcoal">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forge-teal shrink-0" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(getLine(i))) {
        items.push(getLine(i).replace(/^\d+\.\s/, ""));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="space-y-1.5 my-4 ml-1 list-decimal list-inside">
          {items.map((item, idx) => (
            <li key={idx} className="text-charcoal">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={`p-${i}`} className="text-charcoal leading-relaxed my-4">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let keyIdx = 0;

  while (remaining.length > 0) {
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    const codeMatch = remaining.match(/`(.+?)`/);

    let nextMatch: { index: number; length: number; type: "bold" | "code"; content: string } | null = null;

    if (boldMatch && boldMatch.index !== undefined && boldMatch[1]) {
      nextMatch = { index: boldMatch.index, length: boldMatch[0].length, type: "bold", content: boldMatch[1] };
    }
    if (codeMatch && codeMatch.index !== undefined && codeMatch[1]) {
      if (!nextMatch || codeMatch.index < nextMatch.index) {
        nextMatch = { index: codeMatch.index, length: codeMatch[0].length, type: "code", content: codeMatch[1] };
      }
    }

    if (!nextMatch) {
      parts.push(remaining);
      break;
    }

    if (nextMatch.index > 0) {
      parts.push(remaining.slice(0, nextMatch.index));
    }

    if (nextMatch.type === "bold") {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-ink">
          {nextMatch.content}
        </strong>
      );
    } else {
      parts.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1.5 py-0.5 text-sm rounded bg-mist font-mono text-forge-blue"
        >
          {nextMatch.content}
        </code>
      );
    }

    remaining = remaining.slice(nextMatch.index + nextMatch.length);
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Find related posts (same category, excluding current)
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.category === post.category)
    .slice(0, 2);

  // If not enough same-category posts, fill with recent ones
  const relatedPosts =
    related.length >= 2
      ? related
      : [
          ...related,
          ...posts
            .filter((p) => p.slug !== post.slug && !related.find((r) => r.slug === p.slug))
            .slice(0, 2 - related.length),
        ];

  return (
    <article className="py-12 sm:py-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate hover:text-forge-blue transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-pill bg-forge-teal-light text-forge-blue">
              {post.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
            <time className="text-xs text-slate" dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">
            {post.title}
          </h1>
        </header>

        {/* Decorative divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-forge-teal/40 to-transparent mb-10" />

        {/* Content */}
        <div className="prose-passportforge">{renderMarkdown(post.content)}</div>

        {/* CTA */}
        <div className="mt-12 p-6 sm:p-8 rounded-card bg-forge-blue text-center">
          <h3 className="font-serif text-xl text-white mb-2">
            Ready to create your first product passport?
          </h3>
          <p className="text-sm text-forge-teal mb-5">
            Start free — create up to 10 EU-compliant Digital Product Passports
            in minutes.
          </p>
          <Link href="/signup">
            <Button variant="accent" size="lg">
              Get Started Free
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-xl text-ink mb-6">
              Related articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rp) => (
                <Link key={rp.slug} href={`/blog/${rp.slug}`}>
                  <Card hover className="h-full">
                    <span className="px-2 py-0.5 text-[10px] font-medium rounded-pill bg-forge-teal-light text-forge-blue">
                      {rp.category}
                    </span>
                    <h3 className="font-medium text-ink text-sm mt-2 mb-1 line-clamp-2">
                      {rp.title}
                    </h3>
                    <p className="text-xs text-slate line-clamp-2">
                      {rp.excerpt}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
