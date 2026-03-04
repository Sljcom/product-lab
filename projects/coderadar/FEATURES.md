# CodeRadar — Feature List (MoSCoW)

## Must Have (MVP — Launch Features)

### 1. GitHub OAuth Connection
- One-click "Connect GitHub" flow via GitHub OAuth
- Read-only access to repository contents and metadata
- Repo selection picker — user chooses which repo(s) to scan
- Support for both public and private repositories

### 2. Automated Code Analysis Engine
- **Security scanning**: Run Semgrep (open-source) and `npm audit` to detect known vulnerabilities, insecure patterns, hardcoded secrets
- **Dependency health**: Check for outdated packages, deprecated dependencies, packages with known CVEs, dependency freshness score
- **Code duplication**: Use jscpd to detect copy-paste patterns and calculate duplication ratio
- **Test coverage gaps**: Detect presence/absence of test files, test-to-code ratio, untested critical paths (auth, payments)
- **Architecture basics**: Circular dependency detection (madge), file structure analysis, package.json health

### 3. Business Risk Dashboard
- **Overall "Ship Confidence Score"**: 0-100 composite score, visually prominent
- **Category grades**: Security (A-F), Dependencies (A-F), Maintainability (A-F), Test Coverage (A-F)
- **Grade visualization**: Large, color-coded letter grades (green A → red F) with progress rings
- **Issue count summary**: "12 critical, 8 high, 23 medium, 41 low" with severity color coding
- **Trend sparklines**: Mini charts showing score changes over the last 4-12 weeks

### 4. Plain-English Issue Explanations
- Every finding translated from technical jargon to business-impact language
- AI-generated (Claude Haiku) explanations for each issue category
- Risk impact statements: "What could go wrong" in business terms
- Recommended actions in plain English: "Ask your developer to update package X"
- Severity badges: Critical / High / Medium / Low with clear visual hierarchy

### 5. Weekly Email Reports
- Automated weekly email with score summary, trend direction, and top issues
- Plain-English format — designed to be forwarded to stakeholders
- "Score went up/down" indicators with arrows
- Top 3 most important issues that need attention
- One-click link back to full dashboard

### 6. User Authentication & Account Management
- GitHub OAuth sign-in (primary method)
- Email/password as alternative (Supabase Auth)
- Account settings: email preferences, notification frequency
- Delete account + data export (GDPR compliance)

### 7. Landing Page
- Clear value proposition: "Credit score for your codebase"
- How it works (3 steps: Connect → Scan → Understand)
- Pricing table with Free / Starter / Pro / Team tiers
- Demo/example dashboard screenshot
- FAQ section addressing privacy and accuracy concerns

### 8. Privacy & Compliance
- Cookie consent banner (Accept/Reject equally visible)
- Privacy policy page at `/privacy`
- Terms of service at `/terms`
- Clear data handling disclosure (read-only access, no code storage)
- Analytics deferred until consent given

### 9. Subscription Management
- Stripe integration for paid plans
- Plan selection and upgrade/downgrade flow
- Billing history and invoice access
- Cancel subscription with data retention options

---

## Should Have (Post-Launch Priority)

### 10. Shareable Reports
- Generate PDF/link report of current scan results
- Designed for sharing with investors, board members, or agency clients
- Includes CodeRadar branding, date, and repo name
- One-click share button on dashboard

### 11. Slack Notifications
- Connect Slack workspace
- Alert on score drops > 10 points
- Weekly summary posted to chosen channel
- Configurable alert thresholds

### 12. Multiple Repository Management
- Dashboard showing all connected repos with scores at a glance
- Compare scores across repos
- Aggregate "portfolio health" view for Team plan users

### 13. Action Items / Fix Priority List
- AI-generated prioritized list of fixes
- Estimated effort level (Quick Fix / Half Day / Major Effort)
- "Share with developer" button that formats issues as a task list
- Track which items have been resolved between scans

### 14. On-Demand Rescan
- Button to trigger a new scan outside the weekly schedule
- Useful after deploying fixes to see immediate score improvement
- Rate-limited to prevent abuse (Starter: 4/month, Pro: 10/month, Team: unlimited)

---

## Could Have (Future Roadmap)

### 15. Investor-Ready Report (Premium)
- One-time purchase ($249)
- Comprehensive AI-written executive summary
- Competitive code benchmarking (anonymized aggregate data)
- Formatted for inclusion in data rooms
- Risk assessment letter

### 16. Historical Trend Dashboard
- Full history of all scans (90 days Starter, 1 year Pro/Team)
- Score timeline chart with annotations (e.g., "major dependency update")
- Export trend data as CSV

### 17. Multi-Language Support
- Expand beyond JavaScript/TypeScript to Python, Go, Rust, Java
- Language-specific analysis rules and benchmarks

### 18. GitHub App Integration
- Install as GitHub App for deeper integration
- Automatic scanning on push/PR
- Status checks on pull requests
- Comment summaries on PRs

### 19. Team Features
- Invite team members with different roles (Admin, Viewer)
- Per-user notification preferences
- Activity log showing who viewed/shared reports

---

## Won't Have (Explicitly Out of Scope for MVP)

- **CI/CD integration** — MVP is dashboard-only, not a CI/CD gate
- **Code fix suggestions** — We explain problems, not write patches
- **Real-time IDE integration** — We're a dashboard, not an IDE extension
- **Self-hosted/on-premises** — Cloud-only for MVP
- **Mobile app** — Web-only responsive design
- **Custom analysis rules** — Fixed rule sets for MVP, customization later
- **White-labeling** — No agency branding on reports yet
- **Non-JavaScript languages** — MVP focuses on JS/TS ecosystem (matching vibe coding tools)
- **Git blame / developer attribution** — We grade the code, not the developer
- **Automated PR creation with fixes** — We identify problems, user handles fixes
