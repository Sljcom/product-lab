import { motion } from "framer-motion";
import { Globe, Bookmark, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useDrops } from "@/hooks/useDrops";
import { Card } from "@/components/Card";
import { DropCard } from "@/features/dashboard/DropCard";

export function ProfileView() {
  const { user, profile } = useAuth();
  const { data: drops } = useDrops(user?.id);
  const publicDrops = drops?.filter((d) => d.is_public) ?? [];
  const totalLinks = drops?.reduce((sum, d) => sum + (d.link_count ?? 0), 0) ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-3xl"
    >
      {/* Profile header */}
      <Card className="p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary-100">
            <User className="size-8 text-primary-500" />
          </div>
          <div className="flex-1">
            <h1 className="font-heading text-xl font-bold text-text-primary">
              {profile?.display_name ?? "User"}
            </h1>
            <p className="text-sm text-text-tertiary">
              @{profile?.username ?? "user"}
            </p>
            {profile?.bio && (
              <p className="mt-2 text-sm text-text-secondary">{profile.bio}</p>
            )}
            <div className="mt-3 flex gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1">
                <Globe className="size-4" />
                {publicDrops.length} public drops
              </span>
              <span className="flex items-center gap-1">
                <Bookmark className="size-4" />
                {totalLinks} links
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Public drops */}
      <h2 className="font-heading text-lg font-semibold text-text-primary mb-4">
        Public Drops
      </h2>
      {publicDrops.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {publicDrops.map((drop) => (
            <DropCard key={drop.id} drop={drop} />
          ))}
        </div>
      ) : (
        <Card className="p-6 text-center">
          <p className="text-sm text-text-secondary">
            No public drops yet. Make a drop public to show it here.
          </p>
        </Card>
      )}
    </motion.div>
  );
}
