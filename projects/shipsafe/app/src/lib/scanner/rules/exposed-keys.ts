import type { Finding } from "@/types/scan";
import { generateId } from "@/lib/utils";

interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

const KEY_PATTERNS = [
  {
    pattern: /(?:sk_live_|sk_test_)[a-zA-Z0-9]{20,}/g,
    name: "Stripe Secret Key",
    description:
      "A Stripe secret key was found in your code. This key allows anyone to make charges, issue refunds, and access your Stripe account data.",
    impact:
      "An attacker could steal customer payment information, make unauthorized charges, or drain your Stripe balance.",
    fix: "Move this key to a server-side environment variable. Never include it in client-side code.",
    fixCode: `// .env.local (server-side only - no NEXT_PUBLIC_ prefix)
STRIPE_SECRET_KEY=sk_live_your_key_here

// In your API route:
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)`,
  },
  {
    pattern:
      /(?:NEXT_PUBLIC_|VITE_|REACT_APP_)(?:SUPABASE_SERVICE_ROLE|SERVICE_ROLE)/gi,
    name: "Supabase Service Role Key Exposed to Client",
    description:
      "Your Supabase service role key is prefixed with NEXT_PUBLIC_ or VITE_, which exposes it to the browser. This key bypasses Row Level Security.",
    impact:
      "Anyone can read, modify, or delete ALL data in your database, bypassing all security rules you've set up.",
    fix: "Remove the NEXT_PUBLIC_ or VITE_ prefix. This key should only be used server-side.",
    fixCode: `// WRONG - exposed to browser:
NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY=eyJ...

// RIGHT - server-side only:
SUPABASE_SERVICE_ROLE_KEY=eyJ...`,
  },
  {
    pattern:
      /(?:sk-|sk-proj-)[a-zA-Z0-9_-]{20,}/g,
    name: "OpenAI API Key",
    description:
      "An OpenAI API key was found in your code. This key allows anyone to make API calls billed to your account.",
    impact:
      "An attacker could run up thousands of dollars in API charges on your account within minutes.",
    fix: "Move this key to a server-side environment variable.",
    fixCode: `// .env.local (server-side only)
OPENAI_API_KEY=sk-your_key_here

// Use in an API route, never in client code:
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  headers: { 'Authorization': \`Bearer \${process.env.OPENAI_API_KEY}\` }
})`,
  },
  {
    pattern:
      /(?:NEXT_PUBLIC_|VITE_|REACT_APP_)(?:.*?)(?:SECRET|PRIVATE|PASSWORD|TOKEN)(?:_KEY)?[\s]*[=:]/gi,
    name: "Secret in Client Environment Variable",
    description:
      "A variable containing 'SECRET', 'PRIVATE', 'PASSWORD', or 'TOKEN' is exposed to the browser via a NEXT_PUBLIC_ or VITE_ prefix.",
    impact:
      "Sensitive credentials are visible to anyone who opens browser dev tools on your site.",
    fix: "Remove the NEXT_PUBLIC_ or VITE_ prefix so this variable stays server-side only.",
    fixCode: `// WRONG:
NEXT_PUBLIC_JWT_SECRET=my_secret

// RIGHT:
JWT_SECRET=my_secret`,
  },
  {
    pattern:
      /(?:password|secret|api_key|apikey|api_secret|private_key)\s*[:=]\s*["'][^"']{8,}["']/gi,
    name: "Hardcoded Credential",
    description:
      "A password, API key, or secret appears to be hardcoded directly in your source code instead of being stored in an environment variable.",
    impact:
      "Anyone who sees your source code (including in your git history) can access this credential. If pushed to a public repo, it's immediately compromised.",
    fix: "Move this value to an environment variable in .env.local and reference it with process.env.",
    fixCode: `// WRONG:
const apiKey = "sk_live_abc123def456"

// RIGHT:
const apiKey = process.env.API_KEY`,
  },
];

export const exposedKeysRules: ScanRule[] = KEY_PATTERNS.map(
  (pattern, index) => ({
    id: `exposed-key-${index + 1}`,
    name: pattern.name,
    severity: "critical" as const,
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const matches = code.matchAll(pattern.pattern);

      for (const match of matches) {
        const lineNumber = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: `exposed-key-${index + 1}`,
          severity: "critical",
          title: pattern.name,
          description: pattern.description,
          impact: pattern.impact,
          fixInstructions: pattern.fix,
          fixCode: pattern.fixCode,
          fileName: filename,
          lineNumber,
        });
      }

      return findings;
    },
  })
);
