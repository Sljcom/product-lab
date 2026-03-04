import type { Finding } from "@/types/scan";
import { generateId } from "@/lib/utils";

interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

export const securityHeadersRules: ScanRule[] = [
  {
    id: "missing-rate-limit-1",
    name: "No Rate Limiting on API",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];

      // Only check config files and API routes
      if (
        !filename.match(
          /(?:route|api|middleware|next\.config)\.(ts|js|tsx|jsx|mjs)$/
        )
      )
        return findings;

      // Check for route handlers specifically
      const hasExportedHandler =
        /export\s+(?:async\s+)?function\s+(?:POST|PUT|DELETE|PATCH)/g.test(
          code
        );
      if (!hasExportedHandler) return findings;

      const hasRateLimit =
        /(?:ratelimit|rate.limit|throttle|limiter|upstash)/i.test(code);

      if (!hasRateLimit) {
        findings.push({
          id: generateId(),
          ruleId: "missing-rate-limit-1",
          severity: "warning",
          title: "Your API can be overwhelmed by too many requests",
          description:
            "This API endpoint has no rate limiting. An attacker or bot could send thousands of requests per second, overloading your server or running up your costs.",
          impact:
            "Service disruption, high infrastructure costs, or brute-force attacks on login endpoints.",
          fixInstructions:
            "Add rate limiting to your API routes. Use a library like @upstash/ratelimit for serverless environments, or implement a simple in-memory limiter.",
          fixCode: `// Simple in-memory rate limiter for development:
const requestCounts = new Map<string, { count: number; resetTime: number }>();

function isRateLimited(ip: string, limit = 10, windowMs = 60000): boolean {
  const now = Date.now();
  const record = requestCounts.get(ip);

  if (!record || now > record.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + windowMs });
    return false;
  }

  record.count++;
  return record.count > limit;
}

// In your API route:
export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  if (isRateLimited(ip)) {
    return Response.json({ error: 'Too many requests' }, { status: 429 });
  }
  // ... handle request
}`,
          fileName: filename,
          lineNumber: 1,
        });
      }

      return findings;
    },
  },
  {
    id: "http-not-https-1",
    name: "HTTP URL Instead of HTTPS",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      // Match http:// URLs that aren't localhost
      const pattern = /["']http:\/\/(?!localhost|127\.0\.0\.1|0\.0\.0\.0)[^"'\s]+["']/g;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "http-not-https-1",
          severity: "warning",
          title: "Using unsecured HTTP instead of HTTPS",
          description:
            "Your code references an HTTP URL (not HTTPS). Data sent over HTTP is not encrypted and can be intercepted by anyone on the network.",
          impact:
            "Passwords, tokens, and user data sent over HTTP can be stolen by network attackers (man-in-the-middle attacks).",
          fixInstructions:
            "Change http:// to https:// for all external URLs. Ensure your deployment uses HTTPS everywhere.",
          fixCode: `// WRONG:
const apiUrl = 'http://api.example.com/data';

// RIGHT:
const apiUrl = 'https://api.example.com/data';`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
];
