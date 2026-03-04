"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Share2 } from "lucide-react";
import { useCart } from "@/features/cart/useCart";
import { Button } from "@/components/ui/Button";
import { CheckoutSuccessIllustration } from "@/components/illustrations/CheckoutSuccessIllustration";
import { ConfettiCelebration } from "@/components/ConfettiCelebration";
import { RecentlyViewed } from "@/features/products/RecentlyViewed";
import {
  TwitterXIcon,
  FacebookIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import { ROUTES, APP_NAME } from "@/lib/constants";

interface ShareButtonProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function ShareButton({ label, icon, onClick }: ShareButtonProps) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:border-gray-600"
    >
      {icon}
      {label}
    </button>
  );
}

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCart((s) => s.clearCart);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  // Fire confetti after a short delay to let the page animate in first
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Confetti celebration burst */}
      <ConfettiCelebration active={showConfetti} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <CheckoutSuccessIllustration className="mx-auto h-44 w-52" />
      </motion.div>
      <motion.h1
        className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        Order Confirmed!
      </motion.h1>
      <motion.p
        className="mt-3 text-gray-600 dark:text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.45 }}
      >
        Thank you for your order. Your custom products are being prepared for printing.
      </motion.p>
      <motion.p
        className="mt-2 text-sm text-gray-500 dark:text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.55 }}
      >
        You&apos;ll receive an email confirmation with tracking information once your order ships.
      </motion.p>
      {sessionId && (
        <motion.p
          className="mt-4 rounded-lg bg-gray-50 px-4 py-2 text-xs text-gray-400 dark:bg-gray-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.6 }}
        >
          Order reference: {sessionId}
        </motion.p>
      )}
      <motion.div
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.65 }}
      >
        <Link href={ROUTES.orders}>
          <Button variant="outline">Track Your Order</Button>
        </Link>
        <Link href={ROUTES.products}>
          <Button>Create Another</Button>
        </Link>
      </motion.div>

      {/* Share section */}
      <motion.div
        className="mt-10 border-t border-gray-100 dark:border-gray-800 pt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.8 }}
      >
        <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
          Show off your creation
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ShareButton
            label="Share on X"
            icon={<TwitterXIcon className="h-4 w-4" />}
            onClick={() => {
              const text = encodeURIComponent(`Just designed custom merch on ${APP_NAME}! Check it out`);
              const url = encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "");
              window.open(
                `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
                "_blank",
                "noopener,noreferrer,width=600,height=500"
              );
            }}
          />
          <ShareButton
            label="Facebook"
            icon={<FacebookIcon className="h-4 w-4 text-[#1877F2]" />}
            onClick={() => {
              const url = encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "");
              window.open(
                `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                "_blank",
                "noopener,noreferrer,width=600,height=500"
              );
            }}
          />
          <ShareButton
            label="WhatsApp"
            icon={<WhatsAppIcon className="h-4 w-4 text-[#25D366]" />}
            onClick={() => {
              const text = encodeURIComponent(`Just designed custom merch on ${APP_NAME}! ${typeof window !== "undefined" ? window.location.origin : ""}`);
              window.open(
                `https://wa.me/?text=${text}`,
                "_blank",
                "noopener,noreferrer"
              );
            }}
          />
          {typeof navigator !== "undefined" && navigator.share && (
            <ShareButton
              label="More"
              icon={<Share2 className="h-4 w-4" />}
              onClick={() => {
                navigator.share({
                  title: `My Custom Merch on ${APP_NAME}`,
                  text: `Just designed custom merch on ${APP_NAME}!`,
                  url: window.location.origin,
                }).catch(() => {/* cancelled */});
              }}
            />
          )}
        </div>
      </motion.div>

      {/* Recently Viewed — encourage continued shopping */}
      <motion.div
        className="mt-10 border-t border-gray-100 dark:border-gray-800 pt-4 text-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.9 }}
      >
        <RecentlyViewed maxItems={6} />
      </motion.div>
    </motion.div>
  );
}
