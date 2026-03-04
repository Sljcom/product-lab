# User Personas & Validation: FeedVault

> Privacy-first personal content hub: RSS + bookmarks + read later

**Date:** 2026-02-18
**Phase:** 3 — Persona Testing & User Validation

---

## Persona 1: Sarah Chen — The Displaced Pocket Power User

### Demographics
- **Age:** 34
- **Occupation:** UX designer at a mid-size SaaS company
- **Location:** Portland, OR
- **Tech Comfort Level:** Moderate-high. Uses many apps daily, comfortable with browser extensions and cloud services, but does not self-host anything and has never touched Docker.

### Goals and Frustrations
- **Goals:** Rebuild her save-for-later workflow that Pocket provided for 8 years. Wants one place to save articles, blog posts, and long-reads. Needs reliable offline reading for her bus commute.
- **Frustrations:** Still angry about Pocket shutting down with barely any migration path. Tried Instapaper but found it too basic. Tried Readwise Reader but found it overwhelming and expensive for what she needs. Has bookmarks scattered across Chrome, a Notes doc, and a half-abandoned Raindrop.io account. Hates that she now uses 3 tools to do what Pocket did alone.

### Current Solutions
- **Instapaper** (free tier) for read-later — finds it stale and limited
- **Chrome bookmarks** for quick saves — chaotic, no organization
- **Raindrop.io** (free tier) for design inspiration bookmarks — likes the UI but it is not a read-later app
- **Apple Notes** as a dumping ground for URLs she will never revisit

### What Would Make Her Switch
- A single app that replaces Pocket's save-and-read workflow, with bookmarking built in
- Pocket import that actually works (she exported her 2,400 saved articles)
- Clean, distraction-free reading view comparable to Pocket's
- Offline reading that does not require a $10/month subscription
- A fair price — she paid $0 for Pocket, so anything over $5/month feels steep

### Current Spending
- $0/month. Pocket was free. She briefly paid $10/month for Readwise Reader's trial but cancelled after 2 weeks.

---

### User Journey Simulation

**Discovery:** Sarah finds FeedVault through a "Best Pocket Alternatives 2026" article she Googled after Instapaper failed to import her highlights. The article ranks FeedVault alongside Readwise Reader and Raindrop.io. The privacy angle catches her eye because she recently read about Feedly selling reading data.

**First Impression:** Lands on the homepage. "RSS + bookmarks + read-later in one app" immediately clicks — that is exactly what she wants. The $3/month price tag is prominent and feels reasonable. She clicks "Get Started Free" to try it without paying.

**Onboarding:** She imports her Pocket export. All 2,400 articles appear within minutes. She creates a "Design Inspiration" collection and a "To Read This Week" collection. The reading view is clean and familiar — reminds her of Pocket's best days. She saves a few new articles via the browser extension.

**Aha Moment:** The moment she opens the app on her phone during her bus commute and her saved articles are there, formatted beautifully for mobile reading. She thinks: "This is what I've been missing since Pocket died."

**Conversion Decision:** After 2 weeks on the free tier, she hits the 500-bookmark limit. She upgrades to Plus ($3/month) without hesitation — it is cheaper than the coffee she buys every morning. The offline reading and full-text search seal the deal.

**What Would Make Her Leave:** If the reading view becomes cluttered, if syncing breaks, or if articles stop rendering properly. She has zero tolerance for broken formatting after years of Pocket polishing that experience. If a competitor launched a perfect free Pocket clone, she might leave — but she is increasingly attached to the bookmarking features Pocket never had.

**Would She Recommend It?** Yes, actively. She would post about it in her UX designer Slack group and share it on Threads. "Finally found a Pocket replacement that doesn't cost $10/month" is a message she would genuinely send.

### Verdict
- **Would try:** Yes (100%) — directly solves her most pressing problem
- **Would pay:** Yes ($3/month Plus) — hits her value/price sweet spot
- **Would stay:** Yes — high switching cost once library is rebuilt
- **Would recommend:** Yes — she is vocal about tools in her professional network

---

## Persona 2: Marcus Okafor — The Privacy-Focused Developer

### Demographics
- **Age:** 29
- **Occupation:** Backend engineer at a fintech startup
- **Location:** Berlin, Germany
- **Tech Comfort Level:** Expert. Runs a homelab, self-hosts several services, contributes to open source. Could set up Miniflux or FreshRSS in 10 minutes but often doesn't have the energy to maintain them.

### Goals and Frustrations
- **Goals:** Follow 200+ RSS feeds (tech blogs, security advisories, language changelogs, HN). Keep his feed reading data private and under his control. Have a reliable system that does not require weekend maintenance.
- **Frustrations:** Ran self-hosted Miniflux for 2 years but got tired of upgrading it, debugging Docker Compose issues, and managing backups. Tried Feedly and was disgusted when he discovered they sell reading data for ad targeting. Does not trust VC-backed tools after Omnivore's sudden shutdown. Wants the privacy of self-hosting without the operational burden.

### Current Solutions
- **Miniflux** (self-hosted) for RSS — reliable but maintenance-heavy; sometimes breaks after updates
- **Firefox bookmarks** — rarely organized, mostly a graveyard
- **Wallabag** (self-hosted) — set it up once for read-later, rarely uses it because the UI is unappealing
- **Hacker News front page** — manual browsing, no saving

### What Would Make Him Switch
- Privacy guarantees he can verify — open-source components, transparent privacy policy, GDPR compliance (as a Berlin resident, this matters legally and personally)
- An API he can integrate with his scripts and workflows
- OPML import/export so he is never locked in
- Performance that matches or exceeds Miniflux (fast load times, no bloat)
- Confidence the company will not get acquired and shut down (indie/bootstrapped signals)

### Current Spending
- ~$8/month for VPS that runs Miniflux + Wallabag + other self-hosted services. Allocates roughly $3/month mentally to feed reading.

---

### User Journey Simulation

**Discovery:** Marcus sees a "Show HN: FeedVault — privacy-first RSS + read-later, no tracking" post on Hacker News. He clicks because the privacy claim is bold and he wants to see if it holds up. He checks the comments first — looking for skepticism, data collection analysis, or someone who reverse-engineered the network requests.

**First Impression:** Immediately scrolls to the privacy policy and terms of service. Checks if there is API documentation. Looks for any mention of telemetry or analytics. Searches for the company's funding status — when he sees "bootstrapped, no VC" he relaxes slightly. The tech stack (Next.js + Supabase) is familiar and he mentally notes that Supabase's row-level security is a reasonable approach.

**Onboarding:** Exports OPML from Miniflux (206 feeds). Imports into FeedVault. Watches the feeds populate over the next hour. Tests the API with curl — it returns clean JSON. Sets up a cron job to pipe his API responses into his personal knowledge graph. He is cautiously impressed.

**Aha Moment:** He realizes he has not SSH'd into his VPS to fix Miniflux in 3 weeks. His feeds are updating reliably, his bookmarks are in the same app, and he reclaimed 2 hours/month of server maintenance. The API is clean enough for his automation scripts.

**Conversion Decision:** Starts on free tier (50 feeds is not enough for 206 feeds). Upgrades to Plus ($3/month) on day 2 — unlimited feeds plus API access is exactly what he needs. Considers Pro for the data export but decides Plus is sufficient for now.

**What Would Make Him Leave:** Any hint of data selling, tracking pixels, or third-party analytics loaded without consent. A VC funding round announcement. Removing or restricting the API. A data breach or security incident handled poorly. If the service degrades in performance or reliability compared to his self-hosted setup.

**Would He Recommend It?** Selectively. He would recommend it to developer friends who complain about self-hosting fatigue, and he would post about it on Mastodon. He would not recommend it on Reddit without first verifying the privacy claims himself (network tab analysis, privacy policy review).

### Verdict
- **Would try:** Yes (90%) — privacy messaging hits his core values; API access is a strong draw
- **Would pay:** Yes ($3/month Plus) — cheaper than his VPS allocation and zero maintenance
- **Would stay:** Yes, conditionally — stays as long as privacy promises are kept and the API remains open
- **Would recommend:** Yes, to other developers, with caveats about doing their own privacy verification

---

## Persona 3: Dr. Priya Nair — The Knowledge Worker / Academic Researcher

### Demographics
- **Age:** 41
- **Occupation:** Associate professor of environmental policy at a public university
- **Location:** Boston, MA
- **Tech Comfort Level:** Moderate. Comfortable with Zotero, Google Scholar, reference managers, and learning new research tools. Not comfortable with command-line tools, self-hosting, or anything requiring technical configuration.

### Goals and Frustrations
- **Goals:** Stay current with 30+ journals, policy blogs, think tank publications, and news sources relevant to her field. Save and annotate articles for research. Organize sources by project and share curated reading lists with her graduate students.
- **Frustrations:** Her workflow is fractured: Feedly for RSS, Pocket (now dead) for read-later, Zotero for academic papers, Chrome bookmarks for everything else. She spends 20 minutes every morning just checking different apps. Since Pocket shut down, she has been emailing herself article links — her inbox is a disaster. Readwise Reader looked promising but $10/month on an academic salary for yet another subscription felt excessive.

### Current Solutions
- **Feedly** (free tier, 100 feeds) — adequate but she dislikes the "AI research" features she did not ask for and is vaguely uncomfortable with data collection disclosures she skimmed
- **Zotero** for academic papers — loves it, will not replace it, but it is not meant for blog posts and news articles
- **Email to self** — her replacement for Pocket; she knows it is terrible
- **Google Docs** — maintains a shared doc of "Recommended Readings" for her grad students, manually updated

### What Would Make Her Switch
- A single app where she can follow her policy blogs via RSS AND save articles for later reading in one place
- Ability to highlight passages and add notes (she annotates everything)
- Collections she can share with her grad students (even read-only links)
- A price that fits an academic budget — under $5/month is the threshold
- Simple enough to set up in under 10 minutes — she has no patience for complex onboarding

### Current Spending
- $0/month on content tools (Feedly free, Zotero free, Pocket was free). She spends $15/month on other subscriptions (NYT, Atlantic) and is sensitive to subscription fatigue.

---

### User Journey Simulation

**Discovery:** A colleague in her department mentions FeedVault in a Slack conversation about "tools for keeping up with literature." Priya googles it and lands on the homepage. She also finds a blog post comparing it to Feedly and Readwise Reader.

**First Impression:** "RSS + bookmarks + read-later" — she was not specifically looking for RSS, but when she realizes she can follow journals and policy blogs AND save articles in the same place, it clicks. The privacy messaging is a nice bonus but not her primary driver. She is most attracted to the "one app instead of four" promise.

**Onboarding:** She signs up with her university email. Imports her Feedly OPML (32 feeds). Manually adds 5 more policy blogs. Saves a few articles from her email backlog using the browser extension. Creates collections: "Climate Policy 2026," "Student Readings — ENV 401," and "Dissertation Sources." The interface is intuitive — she does not need a tutorial.

**Aha Moment:** She highlights a key paragraph in a saved article, adds a note ("Use this stat in Chapter 3"), and then shares the "Student Readings" collection link with her grad students. In one action, she replaced three tools. She thinks: "Why didn't this exist before?"

**Conversion Decision:** The free tier's 3-collection limit is her trigger. She needs at least 6 collections (one per active project). She upgrades to Plus ($3/month) — it is less than a single journal article's paywall, which puts it in perspective. She considers Pro for the team sharing feature but decides collection sharing via link is sufficient for now.

**What Would Make Her Leave:** If the highlighting and annotation features are unreliable. If saved articles lose their formatting or become unreadable. If the app starts showing AI-generated summaries or recommendations she did not ask for (she values her own curation). If a free alternative emerges that does the same thing.

**Would She Recommend It?** Yes, enthusiastically to colleagues and grad students. She would mention it in her "Research Tools" lecture at the start of each semester. Academic word-of-mouth in her department could bring 10-20 new users from a single recommendation.

### Verdict
- **Would try:** Yes (95%) — the value proposition maps directly onto her daily frustration
- **Would pay:** Yes ($3/month Plus) — affordable and replaces multiple tools
- **Would stay:** Yes — once her research collections are built, switching cost is very high
- **Would recommend:** Yes — actively, to colleagues and students; potential for organic academic network effects

---

## Persona 4: Jake Morrison — The Casual Reader / Hobbyist

### Demographics
- **Age:** 52
- **Occupation:** High school history teacher
- **Location:** Austin, TX
- **Tech Comfort Level:** Low-moderate. Uses an iPhone, Gmail, Facebook, and a few apps. Has heard of RSS but has never used a feed reader. Comfortable using apps but not configuring them. Would never self-host anything.

### Goals and Frustrations
- **Goals:** Keep up with his interests: American Civil War history blogs, woodworking YouTube channels, Texas politics, and fantasy football analysis. Save interesting articles to read during his free period at school or on weekend mornings.
- **Frustrations:** His main content source is social media (Facebook groups, Reddit), but he feels overwhelmed by the noise, ads, and algorithmic content he did not ask for. He used to use Pocket via a friend's recommendation and liked its simplicity — saved an article, read it later, done. Since Pocket shut down, he just opens 15 browser tabs and loses them when his phone restarts.

### Current Solutions
- **Facebook groups** for history and woodworking — high noise, lots of ads and memes mixed with genuine content
- **Reddit** (casual browsing, not logged in) — finds good articles but has no way to save them
- **Safari tabs** — his "read later" system; currently has 47 open tabs across two devices
- **YouTube** — subscriptions for woodworking channels; discovers new content via algorithm

### What Would Make Him Switch
- Something as simple as Pocket was — save it, read it later, no complexity
- He does not care about RSS as a concept, but if the app lets him "follow" his favorite blogs without visiting each one, he would love that
- Must work well on iPhone — he reads 80% on mobile
- Free tier must be genuinely useful — he is unlikely to pay for a content app unless it becomes essential to his daily routine
- No jargon — if the onboarding says "OPML" or "feed URL," he is gone

### Current Spending
- $0/month on content tools. Pays for Netflix ($15.49), Disney+ ($7.99), and his fantasy football league ($50/year). Has never paid for a "reading" app and does not understand why anyone would.

---

### User Journey Simulation

**Discovery:** Jake's 24-year-old daughter sets it up for him. She heard about FeedVault on TikTok (a tech creator did a "Pocket alternatives" video) and knows her dad has been complaining about losing his saved articles. She texts him: "Dad, try this app, it's like Pocket but better."

**First Impression:** He opens the link on his iPhone. The homepage is clean and not intimidating. "Save articles. Follow blogs. Read later." — he understands what this does. He taps "Get Started Free" and signs up with his Google account. No credit card required. He is willing to give it 5 minutes.

**Onboarding:** His daughter helped him add 8 blogs via search (he typed "Civil War history blog" and the app suggested feeds). He installs the browser extension on Safari. He saves an article from Reddit by tapping the share button on his iPhone and selecting FeedVault. It works the way Pocket used to. He smiles.

**Aha Moment:** The next morning, he opens FeedVault over coffee and sees new articles from his history blogs alongside the Reddit article he saved yesterday — all in one place, no ads, no algorithmic noise. He reads a 3,000-word essay about Gettysburg in the clean reading view. He thinks: "This is so much better than scrolling Facebook."

**Conversion Decision:** Jake stays on the free tier for months. 50 feeds and 500 bookmarks is more than he needs. He never hits the limits. He is a happy free user who occasionally tells his friends about it at school. After 6 months, when he has 400+ saved articles organized into collections and full-text search would help him find that one woodworking article about dovetail joints, he considers Plus. His daughter convinces him that $3/month is nothing. He upgrades.

**What Would Make Him Leave:** Complexity. If the app adds too many features and the interface becomes confusing. If the mobile experience degrades. If he has to learn new concepts to keep using it. If his saved articles disappear or the service shuts down (he has been burned by Pocket).

**Would He Recommend It?** Yes, but passively. He would mention it if someone complained about losing articles or if a colleague asked what he uses. He would not write a review or post about it online. His recommendation vector is word-of-mouth in his immediate circle — maybe 3-5 people.

### Verdict
- **Would try:** Yes (75%) — but only with help from a tech-comfortable person or extremely smooth self-onboarding
- **Would pay:** Maybe, eventually ($3/month Plus after 4-6 months) — he needs to build the habit first
- **Would stay:** Yes — once the habit forms, he is very loyal; low likelihood of actively seeking alternatives
- **Would recommend:** Yes, but passively — word of mouth to immediate social circle only

---

## Persona 5: Amara Osei — The Journalist / Content Professional

### Demographics
- **Age:** 37
- **Occupation:** Freelance investigative journalist and newsletter author (Substack, 12K subscribers)
- **Location:** London, UK
- **Tech Comfort Level:** High. Uses professional tools daily (Notion, Slack, Figma, email clients). Comfortable with integrations and automations. Not a developer but can use Zapier, configure APIs with guidance, and evaluate SaaS tools critically.

### Goals and Frustrations
- **Goals:** Monitor 150+ sources across beats (UK politics, climate policy, corporate accountability). Save and organize research material for long-form investigations that span weeks or months. Clip specific passages with annotations. Maintain a personal archive of everything she has read and referenced — her "second brain" for journalism.
- **Frustrations:** She pays for Readwise Reader ($10/month) and it is good, but expensive for a freelancer with variable income. She used Pocket heavily for 6 years before it shut down and lost hundreds of tagged articles in the transition (her export was incomplete). She is furious about lock-in and now prioritizes tools with robust export. She also uses Feedly Pro ($8/month) for RSS — two subscriptions for what should be one tool. She needs highlights, tags, and full-text search to be fast and reliable — these are professional tools for her, not nice-to-haves.

### Current Solutions
- **Readwise Reader** ($10/month) — primary read-later and annotation tool; good but expensive
- **Feedly Pro** ($8/month) — RSS monitoring for source tracking; essential for beat coverage
- **Notion** — master project database where she organizes investigation notes; manually copies highlights from Readwise
- **Google Alerts** — supplementary monitoring for specific names, companies, topics

### What Would Make Her Switch
- A single tool that combines Feedly's RSS monitoring with Readwise's read-later and highlighting — at a lower combined price than $18/month
- Robust tagging and full-text search across all saved content — she searches her archive daily
- Reliable data export (she will never again trust a tool that locks her data in)
- API access for integration with Notion or her custom workflow tools
- Highlights with notes that she can export in a structured format (Markdown preferred)

### Current Spending
- $18/month combined (Readwise Reader $10 + Feedly Pro $8). Would happily pay $5-8/month for a single tool that replaced both. Saving $10-13/month matters on a freelance budget.

---

### User Journey Simulation

**Discovery:** Amara reads a Nieman Lab article about the post-Pocket landscape and tools for journalists. FeedVault is mentioned as a newcomer combining RSS and read-later with privacy focus. She also sees it discussed in a Journalist's Toolbox newsletter. She bookmarks it (ironically, in her browser) and checks it out that evening.

**First Impression:** She immediately evaluates it through a professional lens. Questions running through her mind: "Can it handle 150 feeds without slowing down? Is the search actually full-text or just title-matching? Can I export everything as Markdown? Is the highlighting robust enough for research?" The $5/month Pro price catches her attention — that is $13/month less than her current setup.

**Onboarding:** She imports her Feedly OPML (153 feeds) and her Readwise Reader export (1,800 articles with highlights). She creates collections by investigation: "Thames Water Investigation," "Post Office Scandal Follow-ups," "Climate Policy Q1 2026." She tests the search by looking for a specific paragraph she remembers reading 3 months ago. It finds it in under 2 seconds. She nods approvingly.

**Aha Moment:** She is working on an investigation and needs to find every article she has saved about a specific company over the past year. She searches the company name, gets 34 results across RSS articles and saved bookmarks, filtered by date range. Each result shows her highlights and notes inline. She exports the collection as Markdown and drops it into Notion. The entire process takes 4 minutes. In her old workflow (Feedly + Readwise + manual copy), this would have taken 30 minutes. She thinks: "I'm keeping this."

**Conversion Decision:** She signs up for Pro ($5/month) on day 3. No hesitation. The math is simple: $5 replaces $18. She cancels Readwise Reader and Feedly within the week. The data export feature and API access confirm that she can leave FeedVault if she ever needs to — that freedom paradoxically makes her more committed.

**What Would Make Her Leave:** Search becoming unreliable or slow. Highlight/annotation features regressing. Data export breaking or being paywalled further. A competitor offering journalist-specific features (source verification, collaboration with editors, deadline-linked collections) at a comparable price. If FeedVault takes VC money and she suspects a future enshittification trajectory.

**Would She Recommend It?** Yes, actively and publicly. She would write about it in her newsletter ("My New Research Stack"), tweet about it, and recommend it in the freelance journalist Slack groups she is part of. Journalist recommendations carry weight — one tweet from a respected journalist could drive hundreds of signups.

### Verdict
- **Would try:** Yes (95%) — the cost savings alone justify an evaluation
- **Would pay:** Yes ($5/month Pro, immediately) — replaces $18/month in current tools
- **Would stay:** Yes — professional dependency; once her research archive is built in FeedVault, switching cost is enormous
- **Would recommend:** Yes, actively and publicly — journalists are influential recommenders in the productivity tools space

---

## Objection Analysis

### Top 5 Reasons Someone Would NOT Use FeedVault

**1. "I've never heard of FeedVault — why should I trust a new company with my data?"**

- **Severity:** High. Trust is earned, not declared. A new product claiming "privacy-first" has no track record.
- **Addressable in MVP?** Partially. Ship with a transparent privacy policy, publish the security architecture, offer full data export from day one, and consider open-sourcing non-core components (browser extension, import tools). Building trust takes time, but the right signals accelerate it.
- **Mitigation:** Indie/bootstrapped positioning (no VC = no pressure to monetize data). GDPR compliance as a baseline. SOC 2 or equivalent as a roadmap item for Year 2. Transparent incident response commitment.

**2. "I already use Readwise Reader and it does everything — why switch?"**

- **Severity:** Medium. Readwise Reader is genuinely excellent. Users who can afford $10/month and use its advanced features (spaced repetition, PDF annotation, YouTube transcripts) have little reason to switch.
- **Addressable in MVP?** Yes, for the price-sensitive segment. FeedVault is not trying to beat Readwise on features — it is offering 80% of the value at 30-50% of the price. The target is users who find Readwise too expensive or too complex, not users who love every feature.
- **Mitigation:** Position as the affordable alternative, not the feature-complete alternative. Focus marketing on price-conscious users and those who only need RSS + read-later + bookmarks without PDF annotation, spaced repetition, and other power features.

**3. "What happens if FeedVault shuts down too? I already lost everything in Pocket."**

- **Severity:** Very high. Post-Pocket, post-Omnivore, users have shutdown PTSD. Any new tool in this space faces deep skepticism about longevity.
- **Addressable in MVP?** Yes. Full data export (OPML, JSON, CSV, Markdown) from day one, even on the free tier. Publish a "data portability guarantee" — user data is always exportable, always theirs. Being bootstrapped (not VC-funded) reduces acquisition/shutdown risk. Consider a dead man's switch: if the service goes offline for 30 days, users receive an automated data export email.
- **Mitigation:** Bootstrapped economics mean the service can run profitably at small scale without needing exponential growth. Communicate this explicitly: "We're profitable, not VC-funded, and your data is always exportable."

**4. "I can self-host Miniflux/FreshRSS/Wallabag for free — why pay $3-5/month?"**

- **Severity:** Low-medium. This objection comes from the technical audience (Marcus's persona), but self-hosters are a small percentage of the total addressable market. Most ex-Pocket users have never heard of Docker.
- **Addressable in MVP?** Yes. The value proposition for non-self-hosters is obvious (they cannot self-host). For technical users, the pitch is "your time is worth more than $3/month" — no server maintenance, no backups, no Docker troubleshooting. Plus, FeedVault combines RSS + bookmarks + read-later in one app, while self-hosting typically means running 2-3 separate services.
- **Mitigation:** Do not compete with self-hosting on price. Compete on convenience, integration (all-in-one), and time savings. Offer generous free tier so technical users can evaluate before committing.

**5. "RSS is dead / I don't use RSS / I don't know what RSS is."**

- **Severity:** Medium for the general audience; low for the target audience. Most people under 30 have never used an RSS reader. However, the target audience (ex-Pocket users, knowledge workers, developers, journalists) skews older and more familiar with RSS. Additionally, the "follow blogs" framing avoids the RSS jargon problem.
- **Addressable in MVP?** Yes. Frame the RSS functionality as "follow your favorite sites" rather than "RSS reader." Auto-discover feeds when users paste a blog URL. Recommend popular feeds during onboarding. The user never needs to know what RSS is — they just type a website name and new articles appear.
- **Mitigation:** Marketing should lead with "save articles + follow blogs + read later" rather than "RSS reader." Use "RSS" in technical/developer-facing channels (HN, Reddit) where it is a feature, not jargon. In consumer-facing channels, talk about "following sites" and "your personal feed."

---

## Pricing Sensitivity Analysis

### Per-Persona Willingness to Pay

| Persona | Current Spend | WTP for FeedVault | Target Tier | Conversion Speed |
|---------|--------------|-------------------|-------------|-----------------|
| **Sarah** (ex-Pocket) | $0/mo | $3/mo — sweet spot. Would not pay $5+ for features she does not need. | Plus ($3/mo) | 2 weeks (hits free tier limit) |
| **Marcus** (developer) | ~$3/mo (VPS allocation) | $3/mo — matches what he mentally budgets. API access makes Plus essential. | Plus ($3/mo) | 2 days (needs >50 feeds) |
| **Priya** (researcher) | $0/mo | $3/mo — affordable on academic salary. Would pay $5/mo if team sharing were essential. | Plus ($3/mo), maybe Pro later | 1 month (hits collection limit) |
| **Jake** (casual reader) | $0/mo | $0 for 4-6 months, then $3/mo if habit forms. Resistant to paying for content tools. | Free, then maybe Plus | 4-6 months (slow adoption) |
| **Amara** (journalist) | $18/mo | $5/mo — immediately, with enthusiasm. Saves $13/mo vs current stack. Would pay up to $8/mo. | Pro ($5/mo) | 3 days (professional need) |

### Pricing Insights

1. **The $3/month Plus tier is the workhorse.** Four of five personas target it. It sits below the psychological $5/month threshold where "do I really need this?" kicks in. At $3/month, the decision is almost impulsive — it costs less than a single coffee.

2. **The free tier is essential for adoption, not just marketing.** Jake (casual reader) would never try FeedVault without a free tier. Priya needs to explore before committing. Sarah needs to import her Pocket data and verify it works before paying. The free tier is the on-ramp, not a giveaway.

3. **Pro ($5/month) wins the professional segment.** Amara's persona demonstrates that professionals who currently pay $10-18/month for comparable tool combinations see $5/month as a bargain. Pro should emphasize professional features: advanced search, data export in multiple formats, API access, and team sharing.

4. **Annual pricing nudge matters.** Offering $30/year for Plus (vs $36 if paid monthly) and $48/year for Pro (vs $60 monthly) gives price-sensitive personas a reason to commit. The 17% discount feels meaningful without destroying unit economics.

5. **No one in this persona set would pay $10/month.** That price point is Readwise Reader territory and it is precisely why Amara is looking for an alternative. FeedVault's pricing advantage evaporates above $7/month.

---

## Persona Summary Matrix

| Criteria | Sarah | Marcus | Priya | Jake | Amara |
|----------|-------|--------|-------|------|-------|
| **Would try** | Yes | Yes | Yes | Yes (with help) | Yes |
| **Would pay** | Yes ($3) | Yes ($3) | Yes ($3) | Maybe (later) | Yes ($5) |
| **Would stay 12+ months** | Yes | Conditionally | Yes | Yes | Yes |
| **Would recommend** | Yes (active) | Yes (selective) | Yes (active) | Yes (passive) | Yes (public) |
| **Primary trigger** | Pocket replacement | Privacy + no maintenance | Consolidate tools | Simplicity | Cost savings |
| **Biggest risk** | Better free alternative | Privacy violation | Feature regression | Complexity creep | Search/export quality |
| **Acquisition channel** | SEO ("Pocket alternative") | Hacker News, Mastodon | Colleague referral | Family/friend setup | Journalism press |

---

## Phase 3 Gate Assessment

### Gate Criteria Evaluation

**1. At least 3 of 5 personas would realistically try the product**

**PASS.** All 5 personas would try FeedVault. Sarah (displaced Pocket user), Marcus (developer tired of self-hosting), Priya (researcher needing consolidation), and Amara (journalist seeking cost savings) would all try it with high confidence (90-95%). Jake (casual reader) would try it with moderate confidence (75%), likely needing a prompt from someone in his circle. That is 4 strong and 1 moderate — well above the 3-persona threshold.

**2. At least 2 personas would pay or become regular users**

**PASS.** Four personas would pay: Sarah ($3/mo Plus), Marcus ($3/mo Plus), Priya ($3/mo Plus), and Amara ($5/mo Pro). Jake would become a regular free user and may convert to paid after 4-6 months. That is 4 paying users and 1 committed free user — well above the 2-persona threshold.

**3. No showstopper objections that can't be addressed in MVP**

**PASS.** All 5 objections identified are addressable:
- Trust/newness: mitigated by transparent practices, full data export, bootstrapped positioning
- Readwise competition: mitigated by price positioning (not feature competition)
- Shutdown fear: mitigated by data portability guarantee, bootstrapped economics
- Self-hosting alternative: mitigated by convenience positioning (different audience)
- RSS awareness: mitigated by "follow sites" framing instead of RSS jargon

No objection is a fundamental blocker. The highest-severity objection (shutdown fear) has a concrete, implementable mitigation.

**4. The value proposition is explainable in one sentence**

**PASS.** "FeedVault is a private, affordable app that combines RSS feeds, bookmarks, and read-later into one clean place — no tracking, no ads, starting at $3/month."

### Gate Verdict

**PASS — FeedVault passes all Phase 3 gates.**

The persona analysis reveals strong product-market fit across multiple audience segments:

- **Displaced users** (Sarah, and millions like her) are the immediate growth engine. Pocket's shutdown created urgent demand with no clear winner.
- **Privacy-conscious technical users** (Marcus) provide credibility, word-of-mouth in influential communities (HN, Reddit, Mastodon), and willingness to pay from day one.
- **Knowledge workers** (Priya) and **content professionals** (Amara) represent high-LTV segments with strong retention and influential recommendation networks.
- **Casual readers** (Jake) represent the long-tail — lower conversion but high volume and strong retention once the habit forms.

The pricing structure is validated: $3/month Plus captures the majority of converting users, while $5/month Pro serves professionals who currently overpay for comparable toolsets. The free tier is essential for trust-building and habit formation.

**VERDICT: PASS — Advance FeedVault to Phase 4.**
