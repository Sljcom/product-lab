import type { Finding } from "@/types/scan";
import { generateId } from "@/lib/utils";

interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

export const dataExposureRules: ScanRule[] = [
  {
    id: "console-sensitive-1",
    name: "Sensitive Data in Console Logs",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern =
        /console\.log\s*\([^)]*(?:password|token|secret|key|credential|auth|session)/gi;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "console-sensitive-1",
          severity: "warning",
          title: "Sensitive data is being printed to the console",
          description:
            "Your code logs sensitive information (passwords, tokens, keys) to the console. In production, anyone with browser dev tools can see this data.",
          impact:
            "Leaked credentials or tokens can be used to impersonate users or access protected resources.",
          fixInstructions:
            "Remove console.log statements that contain sensitive data before deploying. Use a proper logging library that can be disabled in production.",
          fixCode: `// WRONG:
console.log('User token:', token);
console.log('Auth result:', { password, email });

// RIGHT — remove sensitive logs entirely:
console.log('User authenticated successfully');
// Or use a logging library:
logger.debug('Auth completed', { userId: user.id }); // no sensitive fields`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
  {
    id: "localstorage-sensitive-1",
    name: "Sensitive Data in localStorage",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern =
        /localStorage\.setItem\s*\(\s*["'][^"']*(?:password|credit|card|ssn|social)["']/gi;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "localstorage-sensitive-1",
          severity: "warning",
          title: "Sensitive data stored in browser storage",
          description:
            "Passwords, credit card numbers, or other sensitive data is being stored in localStorage. This storage is not encrypted and accessible by any JavaScript running on the page.",
          impact:
            "Any third-party script, browser extension, or XSS attack can read everything in localStorage. Sensitive data like passwords and payment info should never be stored there.",
          fixInstructions:
            "Use httpOnly cookies for auth tokens. Never store passwords or payment info client-side. Use server-side sessions for sensitive data.",
          fixCode: `// WRONG:
localStorage.setItem('password', userPassword);
localStorage.setItem('creditCard', cardNumber);

// RIGHT — use httpOnly cookies (set from server):
// Server-side:
response.cookies.set('session', sessionToken, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
});`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
  {
    id: "error-details-1",
    name: "Stack Trace Exposed to Users",
    severity: "warning",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern =
        /(?:res|response|Response)\.(?:json|send|write)\s*\([^)]*(?:error\.stack|err\.stack|\.stack)/g;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "error-details-1",
          severity: "warning",
          title: "Error details are shown to users",
          description:
            "Your error responses include stack traces or internal error details. This gives attackers information about your code structure, file paths, and dependencies.",
          impact:
            "Attackers can use stack trace information to find vulnerabilities in specific libraries you use or understand your internal file structure.",
          fixInstructions:
            "Return generic error messages to users. Log detailed errors server-side only.",
          fixCode: `// WRONG — exposes internals:
return Response.json({ error: error.message, stack: error.stack }, { status: 500 });

// RIGHT — generic message to user, details in server logs:
console.error('Request failed:', error);
return Response.json({ error: 'Something went wrong' }, { status: 500 });`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
];
