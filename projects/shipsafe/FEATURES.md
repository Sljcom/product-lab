# ShipSafe — Feature Planning (MoSCoW)

## Must Have (MVP Launch)

### 1. Code Paste Scanning
- Text area where users paste their code (single file or multiple files)
- Support for JavaScript, TypeScript, Python, HTML, CSS
- Instant analysis with progress indicator
- No account required for first scan

### 2. Security Scanning Engine
- Static analysis using Semgrep rules for common vulnerabilities
- Custom rules for vibe-coding-specific patterns:
  - Exposed API keys in client bundles (Stripe, Supabase service_role, OpenAI)
  - Missing authentication middleware
  - Missing input validation/sanitization
  - Hardcoded secrets and credentials
  - Missing CORS configuration
  - Missing rate limiting indicators
  - Insecure data storage patterns
  - Missing HTTPS enforcement
  - XSS vulnerabilities
  - SQL injection patterns
- Severity classification: Critical (red), Warning (yellow), Safe (green)

### 3. Plain-English Report Card
- Overall safety score (A-F grade + percentage)
- Color-coded findings list (red/yellow/green)
- Each finding includes:
  - Plain-English title ("Your login form can be tricked")
  - What it means (non-technical explanation)
  - Why it matters (real-world impact)
  - How to fix it (step-by-step instructions)
  - Code snippet showing the fix
- Findings prioritized by severity

### 4. Fix Instructions for Vibe Coders
- Fix instructions written for specific tools (Cursor, Lovable, Bolt, Replit)
- "Copy fix" button that copies the corrected code
- "How to apply this fix in [tool]" expandable guide
- Before/after code comparison

### 5. User Authentication
- Email/password signup and login via Supabase Auth
- Magic link option (passwordless)
- Session management
- Account settings page

### 6. Scan History
- List of past scans with dates and scores
- Click to revisit any previous report
- Score trend over time (are you getting safer?)

### 7. Landing Page
- Clear value proposition: "Is your vibe-coded app safe to ship?"
- How it works (3 steps)
- Example report preview
- Pricing comparison
- Social proof / trust indicators
- CTA: "Scan Your Code Free"

### 8. Pricing & Subscription
- Free tier: 3 scans/month, basic findings (top 5 issues)
- Builder ($9/mo): Unlimited scans, full reports, badge
- Pro ($29/mo): Everything + repo monitoring, team sharing, API access
- Stripe integration for payments
- Subscription management (upgrade/downgrade/cancel)

### 9. Privacy & GDPR Compliance
- Cookie consent banner (Accept/Reject equally visible)
- Privacy policy page
- Terms of service page
- Account deletion with data purge
- Data export (JSON)
- Code is analyzed but never permanently stored (scan results stored, source code discarded after analysis)

### 10. Responsive Design
- Mobile-first design
- Works on phone, tablet, desktop
- Scan initiation and report viewing fully functional on mobile

---

## Should Have (Post-Launch Priority)

### 11. GitHub Repo Connection
- OAuth flow to connect GitHub account
- Select repository to scan
- Scan entire repo automatically
- Re-scan on push (webhook-based)

### 12. Safe to Ship Badge
- Embeddable HTML/image badge for websites
- Links to public report summary
- Updates automatically when new scan passes
- Multiple badge styles (light/dark, full/compact)

### 13. File Upload Scanning
- Drag-and-drop project folder upload
- ZIP file upload support
- Automatic file type detection and relevant rule application

### 14. Email Notifications
- Weekly security digest
- Alert on new critical findings (for monitored repos)
- Scan completion notification

### 15. Team Sharing
- Share report via link
- Team workspace (Pro tier)
- Role-based access (viewer/editor)

---

## Could Have (Future Iterations)

### 16. API Access
- REST API for programmatic scanning
- Webhook callbacks on scan completion
- CI/CD integration examples (GitHub Actions, Vercel)

### 17. White-Label Reports
- Custom branding on PDF reports (Agency tier)
- Client management dashboard
- Bulk scanning for agencies

### 18. URL-Based Scanning (DAST-lite)
- Scan a deployed app by URL
- Check security headers
- Test for common misconfigurations
- SSL certificate validation

### 19. AI-Powered Fix Suggestions
- Use AI to generate context-aware fix code
- "Apply fix" workflow that generates a PR-ready diff
- Explain fixes in conversational tone

### 20. Compliance Checklists
- GDPR readiness checklist
- SOC 2 basic checklist
- FERPA/COPPA for educational apps
- PCI DSS basics for payment handling

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Runtime/DAST scanning** — MVP is static analysis only
- **Container/infrastructure scanning** — Focus on application code only
- **Dependency vulnerability scanning** — npm audit covers this; we focus on code logic
- **Mobile app scanning** — Web apps only for MVP
- **Custom scanning rules** — Predefined rules only
- **Multi-language support (i18n)** — English only for MVP
- **Enterprise SSO/SAML** — Email/password and magic link only
- **Automated code fixing** — Show fix suggestions, user applies manually
- **Real-time collaborative editing** — Reports are view-only shares
