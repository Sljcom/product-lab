import type { Finding } from "@/types/scan";
import { generateId } from "@/lib/utils";

interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

export const injectionRules: ScanRule[] = [
  {
    id: "sql-injection-1",
    name: "SQL Injection via String Concatenation",
    severity: "critical",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      // Match SQL queries with template literals containing variables
      const patterns = [
        /(?:query|execute|sql|raw)\s*\(\s*`[^`]*\$\{[^}]+\}[^`]*`/gi,
        /(?:query|execute|sql|raw)\s*\(\s*["'][^"']*["']\s*\+/gi,
        /SELECT\s+.*FROM\s+.*WHERE\s+.*\$\{/gi,
        /INSERT\s+INTO\s+.*\$\{/gi,
        /UPDATE\s+.*SET\s+.*\$\{/gi,
        /DELETE\s+FROM\s+.*\$\{/gi,
      ];

      for (const pattern of patterns) {
        const matches = code.matchAll(pattern);
        for (const match of matches) {
          const line = code.substring(0, match.index).split("\n").length;
          findings.push({
            id: generateId(),
            ruleId: "sql-injection-1",
            severity: "critical",
            title: "Your database query can be tricked by user input",
            description:
              "User input is being inserted directly into a database query. An attacker can type special characters that change what the query does — potentially reading all your data or deleting your database.",
            impact:
              "An attacker could steal all user data, delete your database, or gain admin access by typing specially crafted text into your forms.",
            fixInstructions:
              "Use parameterized queries or an ORM instead of building query strings with user input. Never concatenate user input into SQL.",
            fixCode: `// DANGEROUS — user input in query string:
const result = await db.query(\`SELECT * FROM users WHERE email = '\${email}'\`);

// SAFE — parameterized query:
const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);

// SAFEST — use an ORM like Prisma or Supabase:
const result = await supabase.from('users').select('*').eq('email', email);`,
            fileName: filename,
            lineNumber: line,
          });
        }
      }

      return findings;
    },
  },
  {
    id: "xss-1",
    name: "XSS via dangerouslySetInnerHTML",
    severity: "critical",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern = /dangerouslySetInnerHTML\s*=\s*\{\s*\{\s*__html\s*:/g;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        // Check if DOMPurify or sanitize is used nearby
        const surroundingCode = code.substring(
          Math.max(0, (match.index ?? 0) - 200),
          (match.index ?? 0) + 200
        );
        const hasSanitize =
          /(?:DOMPurify|sanitize|purify)/i.test(surroundingCode);

        if (!hasSanitize) {
          findings.push({
            id: generateId(),
            ruleId: "xss-1",
            severity: "critical",
            title: "Your page can display harmful code from attackers",
            description:
              "You're using dangerouslySetInnerHTML without sanitizing the content first. An attacker could inject malicious JavaScript that runs in your users' browsers.",
            impact:
              "An attacker could steal user sessions, redirect users to fake login pages, or take actions on behalf of logged-in users.",
            fixInstructions:
              "Either avoid dangerouslySetInnerHTML entirely, or sanitize the HTML with DOMPurify before rendering.",
            fixCode: `// Install: npm install dompurify @types/dompurify
import DOMPurify from 'dompurify';

// SAFE — sanitize before rendering:
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userContent) }} />

// SAFEST — avoid dangerouslySetInnerHTML entirely:
<div>{userContent}</div>`,
            fileName: filename,
            lineNumber: line,
          });
        }
      }

      return findings;
    },
  },
  {
    id: "xss-2",
    name: "XSS via eval()",
    severity: "critical",
    check(code: string, filename: string): Finding[] {
      const findings: Finding[] = [];
      const pattern = /\beval\s*\(/g;
      const matches = code.matchAll(pattern);

      for (const match of matches) {
        const line = code.substring(0, match.index).split("\n").length;
        findings.push({
          id: generateId(),
          ruleId: "xss-2",
          severity: "critical",
          title: "eval() can run malicious code on your site",
          description:
            "Your code uses eval() which executes arbitrary JavaScript. If any user input reaches eval(), attackers can run any code they want in users' browsers.",
          impact:
            "Complete compromise — an attacker can steal data, hijack sessions, or take full control of what users see and do on your site.",
          fixInstructions:
            "Remove eval() and find a safer alternative. Use JSON.parse() for JSON data, or a proper parser for expressions.",
          fixCode: `// DANGEROUS:
const result = eval(userInput);

// SAFE alternatives:
const data = JSON.parse(jsonString);        // For JSON data
const value = new Function('return ' + expr)();  // Slightly safer (still avoid if possible)`,
          fileName: filename,
          lineNumber: line,
        });
      }

      return findings;
    },
  },
];
