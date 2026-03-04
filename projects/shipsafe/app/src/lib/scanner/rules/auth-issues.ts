import type { Finding } from "@/types/scan";
import { generateId } from "@/lib/utils";

interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

export const authIssuesRules: ScanRule[] = [
  {
    id: "no-auth-api-1",
    name: "API Route Without Authentication Check",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];

      // Only check API route files
      if (!filename.match(/(?:route|api)\.(ts|js|tsx|jsx)$/)) return findings;
      if (!filename.includes("api")) return findings;

      const hasExportedHandler =
        /export\s+(?:async\s+)?function\s+(?:GET|POST|PUT|DELETE|PATCH)/g.test(
          code
        );
      if (!hasExportedHandler) return findings;

      const hasAuthCheck =
        /(?:getSession|getUser|getAuth|auth\(\)|session|currentUser|getServerSession|getToken|cookies|authorization|bearer)/i.test(
          code
        );

      if (!hasAuthCheck) {
        findings.push({
          id: generateId(),
          ruleId: "no-auth-api-1",
          severity: "warning",
          title: "This API route doesn't check who's making the request",
          description:
            "Your API endpoint handles requests without verifying the user's identity. Anyone on the internet can call this endpoint directly.",
          impact:
            "Unauthorized users could access, modify, or delete data they shouldn't have access to. Bots could abuse the endpoint.",
          fixInstructions:
            "Add authentication checking at the start of your API route handler. If the user isn't authenticated, return a 401 response.",
          fixCode: `import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const supabase = createServerClient(/* ... */);

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Now safe to proceed...
}`,
          fileName: filename,
          lineNumber: 1,
        });
      }

      return findings;
    },
  },
  {
    id: "no-input-validation-1",
    name: "API Input Not Validated",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];

      if (!filename.match(/(?:route|api)\.(ts|js|tsx|jsx)$/)) return findings;

      const hasJsonParse = /request\.json\(\)|req\.body/g.test(code);
      if (!hasJsonParse) return findings;

      const hasValidation =
        /(?:z\.|zod|schema|validate|safeParse|parse\(|yup|joi)/i.test(code);

      if (!hasValidation) {
        findings.push({
          id: generateId(),
          ruleId: "no-input-validation-1",
          severity: "warning",
          title: "User input isn't being checked before use",
          description:
            "Your API reads user input (request.json() or req.body) but doesn't validate its shape or contents. Malicious or malformed data could cause unexpected behavior.",
          impact:
            "Attackers could send unexpected data types, overly large payloads, or specially crafted input to exploit your backend logic.",
          fixInstructions:
            "Use Zod to validate all incoming data at the API boundary. Define a schema for expected input and parse against it.",
          fixCode: `import { z } from 'zod';

const InputSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const result = InputSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: 'Invalid input', details: result.error.flatten() },
      { status: 400 }
    );
  }

  // result.data is now typed and validated
}`,
          fileName: filename,
          lineNumber: 1,
        });
      }

      return findings;
    },
  },
  {
    id: "cors-wildcard-1",
    name: "CORS Allows All Origins",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern =
        /(?:Access-Control-Allow-Origin|cors|origin)\s*[:=]\s*["']\*["']/gi;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "cors-wildcard-1",
          severity: "warning",
          title: "Any website can make requests to your API",
          description:
            "Your CORS policy allows requests from any origin (*). This means any website on the internet can make API calls to your backend.",
          impact:
            "Malicious websites could make requests to your API using your users' credentials (cookies), potentially accessing or modifying their data.",
          fixInstructions:
            "Replace the wildcard (*) with your specific domain(s). Only allow origins you control.",
          fixCode: `// WRONG — allows any website:
'Access-Control-Allow-Origin': '*'

// RIGHT — only your domain:
'Access-Control-Allow-Origin': 'https://yourdomain.com'

// For Next.js, configure in next.config.ts:
headers: [
  {
    source: '/api/:path*',
    headers: [
      { key: 'Access-Control-Allow-Origin', value: 'https://yourdomain.com' }
    ]
  }
]`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
];
