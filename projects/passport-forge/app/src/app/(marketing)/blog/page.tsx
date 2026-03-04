import Link from "next/link";
import type { Metadata } from "next";
import { Clock, ChevronRight } from "lucide-react";
import { posts } from "@/lib/blog";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides, news, and tips about EU Digital Product Passports, ESPR compliance, and sustainable product transparency.",
};

const categories = ["All", "Compliance", "Guide", "Strategy"];

export default function BlogPage() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl text-ink mb-4">
            Compliance guides & insights
          </h1>
          <p className="text-lg text-charcoal max-w-xl mx-auto">
            Everything small brands need to know about EU Digital Product Passports,
            ESPR compliance, and sustainable product transparency.
          </p>
        </div>

        {/* Category filters (static since this is server component) */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`px-4 py-2 text-sm rounded-button whitespace-nowrap ${
                cat === "All"
                  ? "bg-forge-blue text-white"
                  : "bg-white text-charcoal border border-cloud"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Posts list */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card hover className="mb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 text-[10px] font-medium rounded-pill bg-forge-teal-light text-forge-blue">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-medium text-ink mb-1 text-base">{post.title}</h2>
                    <p className="text-sm text-slate line-clamp-2">{post.excerpt}</p>
                    <p className="text-xs text-slate mt-2">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate shrink-0 mt-1" />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <Card className="mt-12 text-center bg-forge-blue border-forge-blue">
          <h3 className="font-serif text-xl text-white mb-2">
            Stay ahead of compliance deadlines
          </h3>
          <p className="text-sm text-forge-teal mb-4">
            Get notified when new regulations drop and new features launch.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-button bg-craft-gold text-white hover:bg-craft-gold-dark transition-colors"
          >
            Get Started Free
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>
    </div>
  );
}
