# ShipSafe — Market Analysis

## Executive Summary

ShipSafe enters the application security testing market at a perfect inflection point: vibe coding has exploded to a $4.7B market with 3.2M+ active non-developer builders, yet security tooling remains designed for experienced developers. 69 vulnerabilities were found across five major vibe coding tools in recent testing, and 45% of AI-generated code fails security tests. The gap between "anyone can build an app" and "no one knows if their app is safe" is massive and growing.

---

## Market Size

### Total Addressable Market (TAM)
- **Global Application Security Testing market:** $12.64B in 2026
- **SAST segment:** ~$2.8B in 2026, growing at 22-24% CAGR
- **Broader AST tools market:** $6.39B in 2026, projected to reach $23.97B by 2035

### Serviceable Addressable Market (SAM)
- **Vibe coding market:** $4.7B in 2026
- **Active vibe coders:** 3.2M+ non-developer builders using tools like Cursor, Lovable, Bolt, Replit
- **GitHub Copilot alone:** 20M+ users, 1.8M paid subscribers
- **92% of US developers** use AI coding tools daily; **41% of all code** is now AI-generated
- **Enterprise adoption:** 90% of Fortune 100 companies use AI development tools
- **Security-specific SAM:** If even 10% of vibe coders need security scanning = 320K+ potential users

### Serviceable Obtainable Market (SOM) — Year 1
- Target: 5,000-10,000 users in first 12 months
- Realistic with viral "Safe to Ship" badge mechanic + community-driven growth in vibe coding communities
- Conservative 0.15-0.3% capture of the vibe coder audience

---

## Trend Analysis

### The Vibe Coding Security Crisis
- By 2028, **40% of new enterprise production software** will be created using vibe coding techniques (Gartner, May 2025)
- AI agents generate **10x more code** than human developers as of 2026
- **45% of AI-generated code** contains security vulnerabilities
- **40%+ of AI-generated code** has exploitable bugs
- December 2025 testing found **69 vulnerabilities** across five popular vibe coding tools (Claude Code, Cursor, Replit, OpenAI Codex, Devin)
- Most common: missing input sanitization, authentication logic removed/altered, authorization checks missing, exposed APIs, injection vulnerabilities

### Market Direction: Strongly Growing
- Vibe coding adoption is accelerating, not slowing
- More non-developers entering the builder space every month
- Enterprise adoption means larger organizations will need compliance-grade security scanning
- Regulatory pressure (GDPR, SOC 2, HIPAA) will force even small builders to demonstrate security
- The gap between "code generation" and "code security" is widening — tools generate code fast but don't audit it

### Timing: Perfect Window
- Problem is new enough that incumbents (Snyk, Checkmarx) haven't fully adapted their UX
- Problem is big enough that media attention and community discussion create organic awareness
- Several startups entering the space validates demand, but none have established dominance yet
- "Safe to Ship" trust badge concept has no direct competitor — could become the standard

---

## Competitor Analysis

### Tier 1: Enterprise Security Platforms (Not Direct Competitors — Too Complex)

| Competitor | Pricing | Strengths | Weaknesses for Vibe Coders |
|-----------|---------|-----------|---------------------------|
| **Snyk** | Free (200 tests/mo), $25/dev/mo Team, $84/dev/mo Business | Market leader, massive vulnerability database, CI/CD integration, 4 product areas (Code, Open Source, Container, IaC) | Designed for experienced DevSecOps teams. Jargon-heavy reports. Overwhelming UI for non-developers. Requires understanding of CVE scores, OWASP categories. |
| **Checkmarx** | Enterprise pricing (custom quotes) | Unified SAST/DAST/SCA/API scanning, 75+ languages, used by 100% of Fortune 100 | Pure enterprise play. Pricing and complexity way beyond indie builders. Not accessible to non-developers. |
| **Cycode** | Enterprise pricing | AI-powered SAST, 94% fewer false positives, full SDLC coverage | Enterprise-focused, requires developer knowledge, not designed for vibe coders. |

**Key takeaway:** These tools are powerful but built for developer teams at companies. A non-technical founder using Lovable would be completely lost in any of these platforms.

### Tier 2: Vibe Coding Security Startups (Direct Competitors)

| Competitor | Pricing | Strengths | Weaknesses |
|-----------|---------|-----------|------------|
| **Vibe App Scanner** | Free basic scan, $5/starter scan, Pro plan with 4 deep scans/mo | Purpose-built for vibe-coded apps. Scans JS bundles, RLS policies, auth flows, security headers. AI-ready markdown export. 3-5 min scans. Has trust badge feature. | Limited to web apps. Scan-by-scan pricing could add up. No repo connection — must provide URL. No ongoing monitoring. |
| **VibeSecurity** | Free tier + premium one-time purchase | Real-time IDE scanning, implemented in Go for performance, open-source core | Requires VS Code/IntelliJ setup — not accessible for Lovable/Bolt/Replit users who work in-browser. IDE-dependent. |
| **PinusX VibeScans** | Free | 100% client-side scanning (no data leaves browser), good privacy story | Limited to pasting code — no repo connection, no URL scanning, no fix guidance, basic output. |
| **Vibeship Scanner** | Free | Free security scanning for vibe coders | Limited features, basic scanning capabilities. |
| **StackHawk (Vibe feature)** | Part of StackHawk pricing | Natural language vulnerability testing, tests actual app behavior (DAST-style) | Part of a larger platform, not standalone. Requires more setup. |
| **OX Security (VibeSec)** | Enterprise pricing | Comprehensive software supply chain security platform | Enterprise-focused, overkill for indie builders. |

### Tier 3: Open-Source Tools (DIY Alternative)

| Tool | Notes |
|------|-------|
| **Semgrep** | Open-source SAST, catches common security issues. Free but requires CLI knowledge and configuration. |
| **ESLint Security Plugins** | Free, catches basic JS security issues. Requires npm/CLI setup. |
| **Trivy** | Container/IaC scanning. Not relevant for most vibe coders. |

**Key takeaway:** DIY tools are powerful but require developer knowledge to set up and interpret results — exactly what vibe coders lack.

---

## Differentiation: Why ShipSafe Wins

### 1. Plain-English Reports (Unique)
No other tool translates security findings into truly non-technical language. Vibe App Scanner comes closest with AI-ready markdown, but ShipSafe's reports are designed from the ground up to be read by someone who has never seen a terminal.

**Example comparison:**
- Snyk: "High severity: SQL Injection (CWE-89) in /api/users.ts:47"
- Vibe App Scanner: "SQL Injection found — here's the fix code"
- ShipSafe: "Your user search can be tricked into revealing everyone's data. Here's what that means, why it's dangerous, and a one-click fix."

### 2. Multiple Input Methods
- Paste code directly (like PinusX, but with better output)
- Connect GitHub repo (like Snyk, but simpler)
- Upload project folder (unique — no git required)
- Scan by URL (like Vibe App Scanner)

### 3. "Safe to Ship" Trust Badge (Viral Mechanic)
Vibe App Scanner has a similar badge feature, but ShipSafe's badge is designed as a viral growth mechanic:
- Embeddable on any website
- Links back to the public report summary
- Creates social proof and drives organic discovery
- Becomes a community standard ("Does your app have a ShipSafe badge?")

### 4. Fix Suggestions Written for Non-Developers
Not just "here's the fix code" but "here's what to do, step by step, in your specific tool (Cursor/Lovable/Bolt)." Context-aware fix instructions.

### 5. Ongoing Monitoring (Not Just One-Time Scans)
Connect your repo and get notified when new vulnerabilities appear as you push code. Most vibe coding security tools are one-time scan only.

---

## Monetization Strategy (Summary — See MONETIZATION.md for Details)

| Tier | Price | Includes |
|------|-------|----------|
| **Free** | $0 | 3 scans/month, basic findings, no badge |
| **Builder** | $9/mo | Unlimited scans, full reports, Safe to Ship badge, 1 repo monitoring |
| **Pro** | $29/mo | Everything in Builder + team sharing, 5 repo monitors, priority scanning, API access |
| **Agency** | $79/mo | Everything in Pro + unlimited repos, white-label reports, client management dashboard |

### Revenue Drivers
1. **Freemium conversion:** Free scans create awareness, paid plans unlock full value
2. **Badge virality:** Every badge on a live site is free marketing
3. **Community growth:** Vibe coding communities (Reddit, Discord, X) drive organic discovery
4. **Agency upsell:** Freelancers/agencies building for clients need professional reports

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Snyk/Checkmarx builds a "simple mode" | Medium | High | Move fast, build community loyalty, focus on non-dev UX that enterprise tools can't easily replicate |
| Vibe coding tools build security in | Medium | Medium | Pivot to certification/badge as primary value (trust layer, not scanning layer) |
| Vibe App Scanner gains dominance | Medium | Medium | Differentiate on repo monitoring, plain-English reports, and multi-input methods |
| Market commoditization | Low (next 2 years) | Medium | Build brand around trust badge, community, and "ShipSafe certified" becoming an industry standard |
| AI-generated code quality improves | Low-Medium | Medium | Security will always need verification — even good code needs audit. Shift focus to compliance/certification. |

---

## Phase 2 Gate Check

- [x] **No dominant monopoly player making this exact thing** — Snyk/Checkmarx don't serve non-developers. Vibe-specific tools are all small startups, no clear winner yet.
- [x] **Clear differentiation from existing solutions** — Plain-English reports, multi-input methods, ongoing monitoring, viral badge mechanic, context-aware fix instructions for specific vibe coding tools.
- [x] **Realistic path to 1,000+ users in first 6 months** — 3.2M+ vibe coders, growing rapidly. Free tier + badge virality + community marketing in r/vibecoding, r/cursor, indie hacker communities.
- [x] **Viable monetization model** — Freemium SaaS with clear value differentiation between tiers. See MONETIZATION.md.
- [x] **Buildable as an MVP with web technologies** — React/Next.js frontend, open-source scanning tools (Semgrep, ESLint) on backend, Supabase for data.

**VERDICT: PASS — Advance to Phase 3**
