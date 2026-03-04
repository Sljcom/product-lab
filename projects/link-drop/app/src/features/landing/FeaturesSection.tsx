import { motion } from "framer-motion";
import { Bookmark, FolderOpen, Users, Search } from "lucide-react";

const features = [
  {
    icon: Bookmark,
    title: "Save Anything",
    description:
      "Save any link with one click. We automatically extract the title, description, and preview image for beautiful visual cards.",
  },
  {
    icon: FolderOpen,
    title: "Organize into Drops",
    description:
      "Group links into named collections called Drops. Set them as public or private. Curate like a playlist.",
  },
  {
    icon: Users,
    title: "Follow & Discover",
    description:
      "Follow Drops from creators and experts. Discover trending collections on topics you care about.",
  },
  {
    icon: Search,
    title: "Search Everything",
    description:
      "Full-text search across all your links, tags, and Drops. Find anything in seconds, not minutes.",
  },
];

export function FeaturesSection() {
  return (
    <section className="border-t border-border bg-surface-alt px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-heading text-2xl font-bold text-text-primary sm:text-3xl">
            Everything you need to organize the web
          </h2>
          <p className="mx-auto mt-3 max-w-md text-text-secondary">
            Stop losing links across 8 different apps. One tool, beautifully
            designed.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="rounded-xl border border-border bg-surface p-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary-100">
                  <Icon className="size-5 text-primary-600" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
