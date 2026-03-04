# CodeRadar — User Personas & Simulated Journeys

## Persona 1: Marcus — The Vibe Coding Founder

**Profile:**
- **Name:** Marcus Chen
- **Age:** 34
- **Occupation:** Solo founder, bootstrapped SaaS
- **Tech comfort:** Low-medium. Can navigate GitHub, copy-paste code, use Cursor/Lovable. Cannot read code or debug independently.
- **Location:** Austin, TX
- **Monthly dev budget:** $0 (builds everything with AI tools)

**Goals & Frustrations:**
- Built his entire MVP using Cursor + Claude. It works, but he has no idea if the code is secure or maintainable.
- Read the "45% of AI code has vulnerabilities" headline and panicked.
- Wants reassurance that his app isn't a ticking time bomb before he launches and collects user data.
- Frustrated that every code quality tool he's tried requires developer knowledge to use.

**Current Solutions:**
- Occasionally asks ChatGPT "is this code secure?" — gets vague answers.
- Has a friend who's a developer review code sometimes, but it's informal and inconsistent.
- Runs `npm audit` when he remembers, but doesn't understand half the output.

**What Would Make Him Switch:**
- A tool that connects to his GitHub repo and gives him a simple score.
- Explanations in plain English — not developer jargon.
- Weekly updates so he knows if things are getting better or worse.

**Spending on This Problem:**
- Currently $0, but would pay $29-59/month for peace of mind. Has paid for "code audits" from Fiverr ($200-500) in the past but didn't understand the deliverables.

### Simulated Journey

1. **Discovery:** Sees a tweet thread: "I scanned 50 vibe-coded apps with CodeRadar — the results were terrifying." Clicks through, intrigued and slightly scared.
2. **First Impression:** Landing page says "Credit score for your codebase. Connect your GitHub, get your score in 2 minutes." Immediately understands the value proposition. No technical jargon in sight.
3. **Sign Up:** Clicks "Scan My Code Free" — connects GitHub via OAuth. Selects his repo. Waits ~60 seconds for the scan.
4. **Aha Moment:** Sees his dashboard: Security: D, Dependencies: C, Maintainability: B-, Ship Confidence: 58/100. Below each score, plain-English explanations: "Your app uses 7 packages with known security holes. Attackers could exploit these to access your users' data."
5. **Would he pay?** **Yes, immediately.** The Security: D score scared him. He wants the weekly reports to track improvement. Signs up for Starter ($29/month).
6. **Would he recommend?** **Yes.** Shares his score in his indie hacker community Discord with the caption "just got my codebase credit score and I'm terrified lol."
7. **What would make him leave?** If the recommendations are too vague or he can't figure out how to improve his score. He needs actionable next steps, not just grades.

**Verdict: STRONG ADOPT** — This is the primary target user. High urgency, low technical ability, willing to pay for clarity.

---

## Persona 2: Diana — The Outsourcing Manager

**Profile:**
- **Name:** Diana Patel
- **Age:** 41
- **Occupation:** Operations director at a mid-size e-commerce company
- **Tech comfort:** Low. Uses Slack, Google Workspace, Shopify. Cannot write or read code.
- **Location:** London, UK
- **Monthly dev budget:** $8,000/month (offshore development agency)

**Goals & Frustrations:**
- Her company hired a Ukrainian dev agency to rebuild their custom inventory management system. The project has been running 8 months and she has no way to tell if the code quality is good.
- Previous agency delivered code that crashed constantly. She doesn't want to repeat that mistake.
- Board asks her "how's the new system going?" and she can only relay what the agency tells her — she has no independent visibility.
- Wants to hold the agency accountable with objective metrics.

**Current Solutions:**
- Relies entirely on the agency's own status reports.
- Hired a freelance "code reviewer" once ($2,000) — got a 40-page report she couldn't understand.
- Uses milestone-based payments but can't verify the quality of deliverables.

**What Would Make Her Switch:**
- A tool that gives her an independent, objective assessment of code quality.
- Shareable reports she can show the board.
- Trend tracking to see if quality is improving or degrading over time.

**Spending on This Problem:**
- Already spending $2K+ on ad-hoc code reviews. Would gladly pay $99/month for continuous monitoring.

### Simulated Journey

1. **Discovery:** Google search: "how to check if developers are writing good code." Finds a CodeRadar blog post titled "How to evaluate your dev agency's code quality (without being technical)."
2. **First Impression:** "Finally, something that speaks my language." The A-F grading system makes immediate sense. Comparison to a credit score clicks.
3. **Sign Up:** Signs up for Team plan ($99/month) to monitor 3 repos. Connects the agency's GitHub org.
4. **Aha Moment:** First weekly report shows Dependency Health: D — "34 of your software packages are outdated, including 5 with critical security patches available. Your agency hasn't updated these in 6 months." She forwards this to the agency's project manager immediately.
5. **Would she pay?** **Yes, enthusiastically.** $99/month is nothing compared to her $8K/month dev spend. This gives her leverage and visibility she's never had.
6. **Would she recommend?** **Yes.** Tells the other operations directors in her professional network. "We use CodeRadar to keep our dev agency honest."
7. **What would make her leave?** If the agency pushes back and says the tool is inaccurate or misleading. She needs confidence that the scores are trustworthy.

**Verdict: STRONG ADOPT** — High-value customer ($99/month), strong word-of-mouth potential in professional networks.

---

## Persona 3: Jordan — The Angel Investor

**Profile:**
- **Name:** Jordan Kim
- **Age:** 52
- **Occupation:** Angel investor, former marketing executive
- **Tech comfort:** Very low. Uses iPhone, email, and basic web apps. Cannot distinguish good code from bad.
- **Location:** San Francisco, CA
- **Portfolio:** 12 early-stage startups, mostly pre-seed/seed

**Goals & Frustrations:**
- Has been burned twice by portfolio companies where "the tech just stopped working" 6 months after investment.
- One startup had a data breach that destroyed user trust and killed the company. He lost $75K.
- Wants to evaluate technical risk as part of due diligence, but currently relies entirely on the founder's word and a brief CTO chat.
- Wishes he had a "CarFax for code" — a simple report showing the health of a startup's technical foundation.

**Current Solutions:**
- Asks founders "how's the code quality?" and trusts their answer.
- Occasionally brings a technical advisor for due diligence ($500-1,000/meeting), but this only happens at larger check sizes.
- No ongoing monitoring after investment.

**What Would Make Him Switch:**
- A simple report he can request from founders as part of due diligence.
- Ongoing monitoring for portfolio companies — an alert if code health drops significantly.
- Something he can literally email to founders and say "run this on your repo and send me the report."

**Spending on This Problem:**
- Would pay $249 for an "Investor-Ready Report" per deal (10 deals/year = $2,490/year). Would pay $99/month for portfolio monitoring.

### Simulated Journey

1. **Discovery:** Another angel mentions CodeRadar at a meetup: "I now require a CodeRadar report as part of my due diligence."
2. **First Impression:** Visits the landing page. "Investor-Ready Code Assessment" section catches his eye. "See if your investment's code is a ticking time bomb — before you write the check."
3. **Sign Up:** Doesn't sign up immediately. Asks his next potential investment to run a CodeRadar scan and share the report.
4. **Aha Moment:** Gets the report. Ship Confidence Score: 42/100. Security: F. "Your application stores passwords in plain text." He passes on the deal — and credits CodeRadar with saving him from a disaster.
5. **Would he pay?** **Yes.** Buys the Investor-Ready Report ($249) for the next deal. Eventually gets Team plan ($99/month) to monitor his 5 active portfolio companies.
6. **Would he recommend?** **Yes, aggressively.** Mentions it in his investor newsletter. "Every angel should require a CodeRadar report."
7. **What would make him leave?** If the reports feel generic or don't actually predict problems. He needs to see correlation between low scores and real-world issues.

**Verdict: MODERATE-STRONG ADOPT** — High LTV but slower adoption curve. The "Investor-Ready Report" is the gateway product. Portfolio monitoring is the sticky subscription.

---

## Persona 4: Priya — The Technical Co-Founder (Skeptic)

**Profile:**
- **Name:** Priya Sharma
- **Age:** 28
- **Occupation:** Full-stack developer, co-founder of an early-stage startup
- **Tech comfort:** Expert. Writes code daily, understands security, uses SonarQube.
- **Location:** Bangalore, India
- **Monthly dev budget:** $0 (she is the dev team)

**Goals & Frustrations:**
- She already uses linters, npm audit, and SonarQube. She knows her code quality.
- Her co-founder (the business person) keeps asking "is our code good?" and she doesn't know how to explain it non-technically.
- Would love a tool that translates her technical reality into something her co-founder and investors can understand.
- Skeptical that a "simplified" tool would be accurate enough. Worries about false positives/negatives misleading non-technical people.

**Current Solutions:**
- SonarQube for her own analysis.
- Manually creates quarterly "tech health" slides for the board — time-consuming and subjective.
- Uses GitHub's built-in security alerts.

**What Would Make Her Switch:**
- She won't switch *from* SonarQube — but she might *add* CodeRadar as a communication tool.
- Needs to trust the accuracy of the scores. Would test by running CodeRadar against repos she knows are good/bad and checking if the scores match her expert assessment.
- Values the shareable reports for investor meetings and board updates.

**Spending on This Problem:**
- Personally wouldn't pay. But might convince the company to pay $29-59/month for stakeholder communication.

### Simulated Journey

1. **Discovery:** Sees a developer on Twitter dismissing CodeRadar as "dumbed down SonarQube." Clicks through out of curiosity.
2. **First Impression:** Skeptical. "A-F grades? Sounds oversimplified." But scans a known-bad repo to test accuracy.
3. **Sign Up:** Uses free tier to scan a public repo she knows has issues.
4. **Aha Moment:** The scores match her expert assessment reasonably well. Security: D (she knows there are CVEs). The plain-English explanations are *actually good* — things she's tried to explain to her co-founder for months, written better than she could.
5. **Would she pay?** **Maybe.** She'd recommend it to her co-founder to subscribe. Sees value as a stakeholder communication tool, not a developer tool.
6. **Would she recommend?** **Conditionally.** "It's not for developers — we have better tools. But for founders who can't read code, it's genuinely useful."
7. **What would make her leave?** Inaccurate scores that create false alarms or false confidence. A single wildly wrong assessment would destroy her trust.

**Verdict: MODERATE ADOPT** — Not the primary buyer, but a critical influencer. Her endorsement (or criticism) carries weight. The tool must be accurate enough to survive developer scrutiny even though developers aren't the target audience.

---

## Persona 5: Alex — The Small Business Owner

**Profile:**
- **Name:** Alex Rivera
- **Age:** 46
- **Occupation:** Owner of a regional restaurant chain (12 locations)
- **Tech comfort:** Very low. Uses POS systems, basic email, and social media for marketing.
- **Location:** Portland, OR
- **Monthly dev budget:** $3,000 (one part-time developer maintains their ordering app)

**Goals & Frustrations:**
- Had a custom online ordering app built 2 years ago by a local agency. The original developer left; a new part-time dev maintains it.
- The app crashes occasionally, and he has no idea why or how to evaluate if the new developer is doing a good job.
- Worried about customer data security (credit cards, addresses) but doesn't know how to verify his app is secure.
- Would describe himself as "knowing nothing about code" — he just wants the app to work and be safe.

**Current Solutions:**
- Trusts his developer's word. Asks "is the app secure?" and gets "yeah, it's fine."
- No monitoring, no code quality checks, no security scans.
- Last security check: never.

**What Would Make Him Switch:**
- Something simple enough that he can connect his GitHub (with developer's help) and see a score.
- An alert system: "your app's security score dropped — here's why in plain English."
- A report he can show his business insurance provider or compliance officer.

**Spending on This Problem:**
- Would pay $29/month if someone explained why it matters. Price-sensitive — wouldn't go above $59/month.

### Simulated Journey

1. **Discovery:** His insurance broker mentions that cyber liability insurance premiums are lower for businesses with demonstrable security monitoring. Googles "code security monitoring for small business."
2. **First Impression:** CodeRadar's landing page is approachable. "Think of it as a credit score for your app's code." He gets it immediately.
3. **Sign Up:** Asks his developer to connect the GitHub repo. Developer does it in 2 minutes.
4. **Aha Moment:** Dashboard shows Security: C-, with a note: "Your ordering app processes customer credit cards but doesn't use HTTPS everywhere. Some payment data could be intercepted." He calls his developer immediately.
5. **Would he pay?** **Yes, cautiously.** $29/month feels reasonable as "insurance" for his digital ordering business. The security angle is the primary driver.
6. **Would he recommend?** **To other business owners, yes.** "I had no idea my app had security issues until CodeRadar found them."
7. **What would make him leave?** If the dashboard is confusing or if he has to do any technical setup himself. Needs to be 100% set-and-forget after initial connection.

**Verdict: MODERATE ADOPT** — Slower to discover the product, but deeply loyal once they understand the value. Security is the primary driver, not code quality per se. Price-sensitive but the $29/month Starter plan fits.

---

## Objection Analysis

### Top 5 Reasons Someone Would NOT Use CodeRadar

| Objection | Severity | Can We Address in MVP? | How |
|-----------|----------|----------------------|-----|
| **1. "I don't even know what GitHub is"** | Medium | Partially | Simplify onboarding with guided setup. But users need GitHub access — this is a hard prerequisite. Target audience must be "non-technical but tech-adjacent" (founders who at least use GitHub for their project). |
| **2. "My developer says code quality tools are useless/inaccurate"** | High | Yes | Ensure analysis accuracy is high enough to withstand developer scrutiny (Persona 4). Publish methodology transparency page. Show which open-source tools are used under the hood. |
| **3. "I scanned once, got my score, don't need to come back"** | High | Yes | Weekly email reports with trend tracking create ongoing value. Alerts on score drops. Monthly "code health trend" summaries. |
| **4. "I don't want to give a third party access to my private code"** | High | Yes | Be transparent about access levels (read-only, no code storage). Offer on-premises scan option in the future. SOC 2 compliance path for enterprise. Clear privacy policy. |
| **5. "$29/month is expensive for something I don't fully understand"** | Medium | Yes | Free tier for public repos. Educational content explaining why code quality matters. ROI calculator showing cost of a data breach vs. $29/month monitoring. |

### Showstopper Assessment

No objections are true showstoppers:
- Objection #1 filters out the very bottom of the non-technical spectrum, but our target audience (founders using vibe coding tools) by definition uses GitHub.
- Objection #2 is addressable through accuracy and transparency.
- Objections #3-5 are standard SaaS challenges with proven solutions.

---

## Pricing Sensitivity Analysis

| Persona | Willingness to Pay | Sweet Spot | Max |
|---------|-------------------|------------|-----|
| Marcus (Vibe Coder) | High | $29/month (Starter) | $59/month |
| Diana (Outsourcing Mgr) | Very High | $99/month (Team) | $199/month |
| Jordan (Angel Investor) | High | $249 one-time + $99/month | $499/report |
| Priya (Tech Co-Founder) | Low (personally) | $29/month (company pays) | $59/month |
| Alex (SMB Owner) | Moderate | $29/month (Starter) | $59/month |

**Conclusion:** $29/month Starter plan is the universal entry point. Power users (Diana, Jordan) naturally upgrade to Team or buy premium reports.

---

## Summary

| Persona | Would Try | Would Pay | Would Recommend | Verdict |
|---------|-----------|-----------|-----------------|---------|
| Marcus (Vibe Coder) | Yes | Yes ($29-59) | Yes | STRONG ADOPT |
| Diana (Outsourcing) | Yes | Yes ($99) | Yes | STRONG ADOPT |
| Jordan (Investor) | Yes | Yes ($99-249) | Yes | MODERATE-STRONG |
| Priya (Tech Founder) | Yes (skeptically) | Maybe ($29 via company) | Conditionally | MODERATE |
| Alex (SMB Owner) | Yes (with help) | Yes ($29) | Yes (to peers) | MODERATE |

**Result: 5/5 would try, 4/5 would pay, 4/5 would recommend.**

The value proposition is clear and immediately understood across all personas. The "credit score" metaphor is universally effective. The biggest risk is accuracy/trust — if scores are wrong, the entire product loses credibility with both technical gatekeepers (Priya) and non-technical users.

**Recommendation: PASS — Advance to Phase 4 (Design & Feature Planning)**
