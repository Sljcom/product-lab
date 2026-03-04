import { motion } from "framer-motion";
import { SignupForm } from "@/features/auth/SignupForm";
import { LinkDropLogo } from "@/components/illustrations/LinkDropLogo";

export function SignupPage() {
  return (
    <motion.div
      className="flex min-h-[80vh] items-center justify-center px-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <LinkDropLogo />
        </div>
        <h1 className="mb-6 text-center font-heading text-2xl font-bold text-text-primary">
          Create your account
        </h1>
        <SignupForm />
      </div>
    </motion.div>
  );
}
