# ShipSafe — Persona Testing & User Validation

## Persona 1: Maya — The Solo Founder

**Demographics:**
- Age: 28
- Occupation: Marketing manager turned solo founder
- Location: Austin, TX
- Tech comfort: Low-medium. Comfortable with Canva, Notion, Shopify. Never opened a terminal.
- Income: $65K from day job, bootstrapping on nights/weekends

**Background:**
Maya has been using Lovable and Cursor to build a niche marketplace for vintage furniture. She watched a YouTube tutorial, connected Supabase, and got her MVP working in a weekend. She's excited but nervous — the app handles user accounts and payment info (via Stripe). She has no idea if the code Lovable generated is secure. She Googled "is my Lovable app secure" and found Reddit threads that scared her.

**Goals:**
- Launch her marketplace without getting hacked or embarrassing herself
- Understand if her app is safe without learning cybersecurity
- Get some kind of proof/certification she can show users that her site is trustworthy

**Frustrations:**
- Security tools she found (Snyk, Checkmarx) feel like they're for "real developers" — she doesn't understand the reports
- She doesn't know what "SQL injection" or "XSS" means
- She's worried about storing user data and potential GDPR issues
- The vibe coding communities give generic advice like "add rate limiting" but she doesn't know how

**Current Solutions:**
- Asked ChatGPT to "make my code secure" — it made changes she doesn't understand
- Skimmed a blog post on OWASP Top 10 — felt overwhelmed
- Considered hiring a freelance security auditor ($500-2000) but can't afford it yet

**What Would Make Her Switch:**
- A tool that speaks her language, not developer jargon
- Clear red/yellow/green severity so she knows what to panic about vs. what's fine
- Fix instructions she can actually follow ("paste this into Lovable")
- A badge she can put on her site to build user trust

**Spending:**
- Currently $0 on security. Would pay $9-15/mo for peace of mind and credibility.

### Simulated Journey

1. **Discovery:** Maya sees a Twitter/X thread: "I scanned 50 Lovable apps and 80% had critical security holes." She clicks through to ShipSafe mentioned in the replies.
2. **First Impression:** Clean, friendly landing page. "Is your vibe-coded app safe to ship?" Immediately feels like this is for her, not for DevOps engineers.
3. **First Scan:** Pastes her GitHub repo URL. Scan runs in 2 minutes. Gets a report card: 2 red (critical), 3 yellow (moderate), 5 green (safe).
4. **Aha Moment:** Clicks on a red finding: "Your database lets anyone read all user data — not just their own. This means any user could see everyone's email addresses and order history." Immediately understands the danger. Sees fix instructions: "In your Supabase dashboard, go to..."
5. **Decision:** Signs up for Builder plan ($9/mo) to unlock all findings and get the Safe to Ship badge. Fixes the critical issues with the step-by-step instructions.
6. **Retention:** Adds the badge to her site footer. Gets email alerts when she pushes new code. Feels confident launching.
7. **Referral:** Posts in r/lovable: "Use ShipSafe before you launch — found 2 critical issues I had no idea about."

**Verdict: Strong YES.** Maya is the ideal customer. She has a clear pain point, willingness to pay, and would become an advocate.

---

## Persona 2: Jake — The Indie Hacker

**Demographics:**
- Age: 34
- Occupation: Full-time indie hacker (ex-product manager)
- Location: Remote, based in Berlin
- Tech comfort: Medium-high. Can write basic JavaScript, comfortable with APIs and Git. Not a trained developer.
- Income: $4K/mo from existing SaaS products

**Background:**
Jake builds and launches micro-SaaS products using Cursor and Claude. He's shipped 3 products in the past year, all generating small revenue. He knows enough to be dangerous — he understands concepts like authentication and databases but doesn't deeply understand security. He's seen horror stories on Hacker News about indie apps getting hacked and losing user trust.

**Goals:**
- Ship products faster without security being a bottleneck
- Avoid embarrassing security incidents that could destroy his reputation
- Have a quick, automated way to check security before each launch

**Frustrations:**
- Security feels like a chore he knows he should do but always skips
- Existing tools require too much setup and configuration
- He doesn't want to spend hours reading vulnerability reports — just tell him what to fix
- Manual security audits are too expensive and slow for his launch cadence

**Current Solutions:**
- Runs `npm audit` occasionally (doesn't fully understand the output)
- Has Cursor suggest security improvements (inconsistent quality)
- Skips security checking for most launches ("I'll deal with it if it becomes a problem")

**What Would Make Him Switch:**
- Fast, automated scanning that fits into his workflow
- GitHub repo integration so he doesn't have to manually scan
- Clear priority: "Fix these 2 things before launch, the rest can wait"
- API access to integrate into his CI/CD pipeline

**Spending:**
- Would pay $29/mo for a tool that saves him time and reduces risk across all his projects.

### Simulated Journey

1. **Discovery:** Sees ShipSafe on Product Hunt. "One-click security for vibe-coded apps." Upvotes and bookmarks.
2. **First Impression:** Connects his GitHub account. Selects a repo. Scan runs automatically.
3. **First Scan:** Gets a report card. 1 critical (exposed API key in client bundle), 4 moderate, 8 low. The critical finding has a one-line fix.
4. **Aha Moment:** "Wait, my Stripe secret key is in the client bundle?!" Fixes it in 30 seconds. Realizes ShipSafe just saved him from a potential financial disaster.
5. **Decision:** Signs up for Pro ($29/mo) to monitor all 3 of his repos. Loves the API access for his deployment scripts.
6. **Retention:** Uses ShipSafe as part of his launch checklist. "Run ShipSafe, fix reds, ship." Scans become routine.
7. **Referral:** Mentions ShipSafe in his newsletter and on Indie Hackers.

**Verdict: Strong YES.** Jake is a power user who'd pay for Pro tier and drive word-of-mouth in indie hacker communities.

---

## Persona 3: Priya — The Freelance Web Builder

**Demographics:**
- Age: 31
- Occupation: Freelance web designer/builder
- Location: Mumbai, India
- Tech comfort: Medium. Designs in Figma, builds with Bolt and Lovable. Basic HTML/CSS knowledge.
- Income: $2-4K/mo from client projects (variable)

**Background:**
Priya builds websites and simple web apps for small businesses using Bolt and Lovable. Her clients are restaurants, salons, yoga studios — they need booking systems, contact forms, and simple e-commerce. She's been able to 10x her output with vibe coding tools but worries about being liable if a client's site gets hacked. She needs something she can show clients to prove the site is secure.

**Goals:**
- Deliver secure websites to clients without becoming a security expert
- Have a professional report or badge she can include in client deliverables
- Differentiate herself from other freelancers ("I include a security audit with every project")

**Frustrations:**
- Can't afford to hire a security consultant for each $500-2000 client project
- Clients occasionally ask "is this secure?" and she doesn't have a good answer
- Existing security tools produce reports that look intimidating to her clients
- No easy way to white-label security reports

**Current Solutions:**
- Tells clients "we use industry-standard security practices" (vague)
- Occasionally runs a free online scanner but doesn't understand results
- Hopes for the best

**What Would Make Her Switch:**
- Professional, client-facing reports she can brand as her own
- Simple pricing that she can build into her project costs
- White-label badge option ("Secured by [her agency name]")
- Scanning that works with Bolt/Lovable outputs

**Spending:**
- Would pay $79/mo for the Agency tier if she can charge clients $50-100 per security audit. Net positive.

### Simulated Journey

1. **Discovery:** A competitor freelancer has a "ShipSafe Certified" badge on their portfolio. Priya searches for it.
2. **First Impression:** Sees the Agency tier with white-label reports. "This is exactly what I need."
3. **First Scan:** Scans a client's booking site built with Bolt. Gets a clean report with 2 minor issues.
4. **Aha Moment:** Generates a branded PDF report and sends it to the client: "Here's your security audit — your site is safe." Client is impressed and refers her to another business.
5. **Decision:** Signs up for Agency ($79/mo). Adds "Security audit included" to her service packages. Raises her prices by $100.
6. **Retention:** Scans every client project before delivery. The badge becomes part of her brand.
7. **Referral:** Recommends ShipSafe in freelancer Facebook groups and Upwork communities.

**Verdict: YES.** Priya represents the Agency tier customer who turns ShipSafe into a revenue multiplier.

---

## Persona 4: Alex — The Skeptical Developer

**Demographics:**
- Age: 26
- Occupation: Junior full-stack developer at a startup
- Location: San Francisco
- Tech comfort: High. CS degree, 3 years experience, comfortable with DevSecOps concepts.
- Income: $95K/year

**Background:**
Alex works at a startup that uses Cursor heavily. His CTO loves vibe coding for rapid prototyping. Alex is the one who has to review the AI-generated code for security issues. He's already familiar with Snyk and Semgrep but thinks they're overkill for his small team. He's skeptical of "security for non-developers" tools — worried they'll give false confidence with surface-level scanning.

**Goals:**
- Quick security sanity check for AI-generated code his team pushes
- Doesn't want to set up a full DevSecOps pipeline for a 5-person startup
- Wants something faster than manually reviewing every AI-generated file

**Frustrations:**
- Snyk is too complex/expensive for a small team
- Manually reviewing AI code is tedious and time-consuming
- AI coding assistants sometimes silently introduce vulnerabilities (missing auth checks, removed input validation)
- His CTO doesn't understand security risks and rushes to ship

**Current Solutions:**
- Manual code review (slow, inconsistent)
- Runs Semgrep locally with custom rules (effective but only he can use it)
- Uses Snyk free tier for dependency scanning (doesn't cover code logic)

**What Would Make Him Switch:**
- Accurate scanning that catches real vulnerabilities (not just obvious stuff)
- Ability to share reports with his non-technical CTO
- API/CI integration so it runs automatically
- False positive rate comparable to Semgrep

**Spending:**
- Would consider Pro ($29/mo) for the team if scanning quality is good enough. Might lobby for Agency ($79/mo) if it replaced their need for Snyk.

### Simulated Journey

1. **Discovery:** Sees a ShipSafe blog post comparing AI code vulnerabilities across tools. Respects the technical depth.
2. **First Impression:** Skeptical. "Another surface-level scanner?" Tries the free tier on a test project.
3. **First Scan:** Impressed that it catches a logic bug where authentication middleware was applied to the wrong routes — a subtle issue that a simple SAST tool would miss.
4. **Aha Moment:** Shows the plain-English report to his CTO. "See this? Our signup flow lets anyone access the admin dashboard." CTO immediately understands and approves budget for the fix.
5. **Decision:** Signs up for Pro ($29/mo). Uses the "share report" feature to keep CTO informed. Integrates via API into their deployment pipeline.
6. **Retention:** Uses ShipSafe as a complement to his manual reviews. Values the plain-English reports for communicating with non-technical team members.
7. **Referral:** Cautiously recommends in developer Slack communities. "It's not Snyk, but it's good for translating findings for non-technical stakeholders."

**Verdict: CAUTIOUS YES.** Alex won't be a champion, but he'd use it and pay for it. The value for him is the communication layer (reports his CTO can read) more than the scanning itself.

---

## Persona 5: Lisa — The Hobby Builder

**Demographics:**
- Age: 42
- Occupation: High school teacher
- Location: Portland, OR
- Tech comfort: Low. Uses apps daily, has never coded before. Started vibe coding as a hobby.
- Income: $55K/year

**Background:**
Lisa saw a TikTok about building apps with Replit and got excited. She built a simple app for her classroom — students can submit homework assignments and she can grade them. It works great on localhost. A colleague suggested she deploy it so students can use it from home. She has no idea what deployment means, let alone whether her app is safe to put on the internet. She's handling student data (names, email addresses) and is vaguely aware of student privacy laws (FERPA).

**Goals:**
- Figure out if her classroom app is safe to deploy
- Understand if she's breaking any privacy laws by collecting student data
- Get a simple yes/no answer: "Can I put this on the internet?"

**Frustrations:**
- Every security tool she's found assumes she's a developer
- She doesn't understand 90% of what security reports say
- She's afraid of deploying and getting in trouble with the school administration
- Doesn't want to bother the school's IT department with a personal project

**Current Solutions:**
- None. She's stuck at "I built it but I don't know if it's safe to deploy."
- Asked ChatGPT but got a long list of things she doesn't understand

**What Would Make Her Switch:**
- A tool that gives a clear green/yellow/red verdict
- Explanations a non-technical person can understand
- Specific guidance about student data privacy
- A confidence boost: "Yes, your app is safe to put online" or "Fix these 2 things first"

**Spending:**
- Might pay $9/mo for a month or two until she feels confident. Unlikely to be a long-term subscriber.

### Simulated Journey

1. **Discovery:** Googles "is my Replit app safe to deploy." Finds a ShipSafe blog post: "Deploying Your First Vibe-Coded App Safely."
2. **First Impression:** Relief. "Finally something that's not talking about CI/CD pipelines and Docker containers."
3. **First Scan:** Uploads her project folder. Gets a report: 1 red (student emails stored in plaintext), 2 yellow (no rate limiting, no HTTPS enforcement), 4 green.
4. **Aha Moment:** "Your app stores student email addresses in a way that anyone with database access can read them. If you're in a school setting, this could violate student privacy policies." She immediately understands why this matters.
5. **Decision:** Signs up for free tier (3 scans is enough for 1 project). Might upgrade to Builder ($9/mo) for the badge to show her school administration.
6. **Retention:** Low. She'll use it for this one project and maybe forget about it. But she'll tell other teachers.
7. **Referral:** Posts in a Facebook teacher group about "making sure your classroom apps are safe."

**Verdict: MODERATE YES.** Lisa would try ShipSafe and get value from it, but she's a low-LTV user. However, her demographic (educators using vibe coding) is growing and represents a niche marketing opportunity.

---

## Objection Analysis

### Top 5 Reasons Someone Would NOT Use ShipSafe

| # | Objection | Severity | Can Address in MVP? | How |
|---|-----------|----------|--------------------|----|
| 1 | **"Free tools like PinusX do the same thing"** | High | Yes | Differentiate on report quality (plain English), fix instructions, repo monitoring, and badge. Free tier must prove ShipSafe is better, not just different. |
| 2 | **"I already use Snyk / I have a developer who handles security"** | Medium | Partially | Position as complementary, not replacement. "ShipSafe translates your Snyk findings so non-developers understand them." For teams, the communication value is the sell. |
| 3 | **"I don't think my app needs security scanning"** | High | Yes | Education-driven marketing. "45% of AI-generated code has security vulnerabilities. Here's what that means for your users." Content marketing + free scan that reveals real issues. |
| 4 | **"I don't trust a tool to scan my proprietary code"** | Medium | Yes | Highlight privacy: scanning can be done client-side for basic checks, or with clear data handling policies. Never store full source code — only scan results. Transparent privacy policy. |
| 5 | **"It's too expensive for a hobby project"** | Low | Yes | Free tier with 3 scans/month covers hobby builders. Only pay when you're serious about launching. |

---

## Pricing Sensitivity

| Persona | Would Pay | Threshold | Notes |
|---------|-----------|-----------|-------|
| Maya (Solo Founder) | $9-15/mo | $20/mo max | Budget-conscious but security is a real need |
| Jake (Indie Hacker) | $29/mo | $50/mo max | Values time savings, can justify cost |
| Priya (Freelancer) | $79/mo | $100/mo max | Passes cost to clients, net positive ROI |
| Alex (Developer) | $29/mo | $29/mo max | Would need to justify to CTO, price-sensitive |
| Lisa (Hobby Builder) | $0-9/mo | $9/mo max | Very price-sensitive, free tier is enough |

---

## Phase 3 Gate Check

- [x] **At least 3 of 5 personas would realistically try the product** — All 5 would try it. Maya, Jake, Priya, and Alex would actively seek it out. Lisa would find it through search.
- [x] **At least 2 personas would pay or become regular users** — Maya ($9/mo), Jake ($29/mo), Priya ($79/mo), and Alex ($29/mo) would all pay. 4 of 5 are paying users.
- [x] **No showstopper objections that can't be addressed in MVP** — All 5 objections have viable MVP solutions. The "free tools do this" objection is the strongest but addressable through quality differentiation.
- [x] **The value proposition is explainable in one sentence** — "ShipSafe scans your vibe-coded app and tells you in plain English if it's safe to ship — with one-click fixes."

**VERDICT: PASS — Advance to Phase 4**
