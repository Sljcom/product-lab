"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2,
  Link2,
  Check,
  X as XIcon,
  MessageCircle,
} from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import {
  TwitterXIcon as TwitterIcon,
  FacebookIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";

interface ShareDesignProps {
  productTitle: string;
  designImageUrl: string | null;
  className?: string;
  variant?: "button" | "icon";
}

export function ShareDesign({
  productTitle,
  designImageUrl,
  className,
  variant = "button",
}: ShareDesignProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const shareText = `Check out this custom ${productTitle} I designed on ${APP_NAME}!`;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (!isOpen) return;

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        const shareData: ShareData = {
          title: `My Custom ${productTitle}`,
          text: shareText,
          url: shareUrl,
        };

        await navigator.share(shareData);
        setIsOpen(false);
      } catch {
        // User cancelled — do nothing
      }
    }
  };

  const openShareWindow = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer,width=600,height=500");
    setIsOpen(false);
  };

  const handleTwitterShare = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    openShareWindow(twitterUrl);
  };

  const handleFacebookShare = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
    openShareWindow(facebookUrl);
  };

  const handleWhatsAppShare = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
    openShareWindow(whatsappUrl);
  };

  if (!designImageUrl) return null;

  const shareOptions = [
    {
      label: copied ? "Copied!" : "Copy link",
      icon: copied ? Check : Link2,
      onClick: handleCopyLink,
      iconColor: copied ? "text-green-600" : "text-gray-500",
    },
    {
      label: "Share on X",
      icon: TwitterIcon,
      onClick: handleTwitterShare,
      iconColor: "text-gray-700 dark:text-gray-300",
    },
    {
      label: "Share on Facebook",
      icon: FacebookIcon,
      onClick: handleFacebookShare,
      iconColor: "text-[#1877F2]",
    },
    {
      label: "WhatsApp",
      icon: WhatsAppIcon,
      onClick: handleWhatsAppShare,
      iconColor: "text-[#25D366]",
    },
  ];

  const hasNativeShare =
    typeof navigator !== "undefined" && !!navigator.share;

  return (
    <div className={`relative ${className ?? ""}`} ref={dropdownRef}>
      {variant === "button" ? (
        <button
          onClick={() => (hasNativeShare ? handleNativeShare() : setIsOpen(!isOpen))}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:border-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-500"
        >
          <Share2 className="h-4 w-4" />
          Share
        </button>
      ) : (
        <button
          onClick={() => (hasNativeShare ? handleNativeShare() : setIsOpen(!isOpen))}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
          title="Share your design"
        >
          <Share2 className="h-3.5 w-3.5" />
          Share
        </button>
      )}

      <AnimatePresence>
        {isOpen && !hasNativeShare && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-gray-700 dark:bg-gray-800"
          >
            <div className="mb-1 flex items-center justify-between px-2.5 py-1.5">
              <span className="text-xs font-semibold text-gray-900 dark:text-gray-100">
                Share your creation
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-0.5 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                aria-label="Close share menu"
              >
                <XIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            {shareOptions.map((option) => (
              <button
                key={option.label}
                onClick={option.onClick}
                className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                <option.icon
                  className={`h-4 w-4 ${option.iconColor}`}
                />
                {option.label}
              </button>
            ))}

            {/* Mobile share hint */}
            <div className="mt-1 border-t border-gray-100 px-2.5 pt-2 pb-1 dark:border-gray-700">
              <button
                onClick={handleNativeShare}
                className="flex w-full items-center gap-3 rounded-lg px-0 py-1.5 text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 sm:hidden"
              >
                <MessageCircle className="h-4 w-4" />
                More options...
              </button>
              <p className="hidden text-xs text-gray-400 dark:text-gray-500 sm:block">
                Share your custom design with friends
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
