import { useState } from "react";
import { Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useConsent } from "@/hooks/useConsent";
import { Button } from "./Button";

export function CookieConsent() {
  const { decided, accept, reject } = useConsent();
  const [dismissed, setDismissed] = useState(false);
  if (decided || dismissed) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm z-50"
          initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}>
          <div className="bg-charcoal border border-dim rounded-xl p-5 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-start gap-3 mb-4">
              <Shield size={20} className="text-cyan shrink-0 mt-0.5" />
              <div>
                <p className="font-pixel text-[10px] text-white mb-1">Cookies &amp; Privacy</p>
                <p className="text-xs text-ash leading-relaxed">
                  We use essential cookies for authentication. Analytics cookies are optional.{" "}
                  <a href="/privacy" className="text-cyan hover:underline">Privacy Policy</a>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => { reject(); setDismissed(true); }} className="flex-1">Reject</Button>
              <Button variant="primary" size="sm" onClick={() => { accept(); setDismissed(true); }} className="flex-1">Accept</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
