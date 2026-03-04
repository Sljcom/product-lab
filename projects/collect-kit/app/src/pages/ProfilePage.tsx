import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Share2, Copy, Crown, Globe } from "lucide-react";
import { usePublicProfile } from "@/hooks/useProfile";
import { ItemGrid } from "@/components/collection/ItemGrid";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProfileSkeleton } from "@/components/ui/Skeleton";
import { PrivateCollectionIllustration } from "@/components/illustrations/PrivateCollectionIllustration";
import { formatCurrency, formatNumber } from "@/lib/format";
import { useState } from "react";

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const cleanUsername = username?.replace("@", "") ?? "";
  const { data, isLoading } = usePublicProfile(cleanUsername);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/@${cleanUsername}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <PrivateCollectionIllustration />
        <h2 className="mt-6 font-heading text-xl font-semibold text-ivory">
          Collector not found
        </h2>
        <p className="mt-2 text-sm text-ash">This profile doesn&apos;t exist or is set to private.</p>
      </div>
    );
  }

  const { profile, items } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
        <div className="h-20 w-20 shrink-0 rounded-full bg-surface-elevated border-2 border-amber/30 flex items-center justify-center">
          <span className="font-heading text-2xl font-bold text-amber">
            {profile.display_name?.charAt(0) ?? profile.username.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <h1 className="font-heading text-xl font-bold text-ivory">
              {profile.display_name ?? profile.username}
            </h1>
            {profile.is_pro && <Badge variant="pro"><Crown className="h-3 w-3" /> PRO</Badge>}
          </div>
          <p className="text-sm text-graphite">@{profile.username}</p>
          {profile.bio && (
            <p className="mt-2 text-sm text-ash max-w-lg">{profile.bio}</p>
          )}
          {/* Stats */}
          <div className="mt-4 flex items-center gap-6 justify-center sm:justify-start">
            <div>
              <span className="font-mono text-lg font-semibold text-ivory">{formatNumber(profile.item_count)}</span>
              <span className="ml-1.5 text-xs text-graphite">items</span>
            </div>
            {profile.total_value != null && (
              <div>
                <span className="font-mono text-lg font-semibold text-amber">{formatCurrency(profile.total_value)}</span>
                <span className="ml-1.5 text-xs text-graphite">est. value</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 shrink-0">
          <Button size="sm" variant="secondary" onClick={handleCopyLink}>
            {copied ? <Copy className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            {copied ? "Copied!" : "Share"}
          </Button>
        </div>
      </div>

      {/* Collection */}
      {!profile.collection_public ? (
        <div className="flex flex-col items-center py-16 text-center">
          <PrivateCollectionIllustration />
          <h2 className="mt-4 font-heading text-lg font-semibold text-ivory">
            This collection is private
          </h2>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <Globe className="h-12 w-12 text-graphite mb-4" strokeWidth={1} />
          <p className="text-sm text-ash">No public items yet.</p>
        </div>
      ) : (
        <ItemGrid items={items} />
      )}
    </motion.div>
  );
}
