# Feature Plan: ShipLog

## Must Have (MVP Launch Blockers)

1. **GitHub OAuth login** — One-click authentication via GitHub. This is the entry point for the entire product. Users expect GitHub-native login for developer tools.

2. **Repository connection & selection** — After login, user selects which GitHub repos to connect. Browse orgs and personal repos. Grant read-only access to commits and PRs.

3. **AI changelog generation from commits/PRs** — Core feature. Reads git history (commits and merged PRs) between two points (tags, date ranges, or last generation) and produces human-readable, categorized release notes. Categories: Features, Fixes, Improvements, Breaking Changes. Must handle messy commit messages gracefully.

4. **Public hosted changelog page** — SEO-optimized, beautiful public page at `shiplog.dev/[username]/[project]` or custom domain. Displays all releases reverse-chronologically. Searchable. Mobile-responsive. Shows version numbers, dates, categories. "Powered by ShipLog" on free tier.

5. **Manual editing before publish** — Users must be able to edit AI-generated content before publishing. Markdown editor with live preview. Add, remove, or rewrite entries. This addresses the "I don't want raw commits public" objection.

6. **Release categorization** — Auto-categorize entries as Feature, Fix, Improvement, or Breaking Change based on commit message analysis. Users can re-categorize manually. Breaking changes get highlighted visually.

7. **Dashboard** — Central hub showing connected repos, recent changelogs, quick stats (total releases, views this month). Clean, minimal UI.

8. **Landing page** — Marketing page explaining the product, showing a live demo changelog, pricing, and GitHub OAuth signup CTA. Must be SEO-optimized for "changelog tool", "release notes generator" etc.

9. **Pricing page** — Clear comparison of Free, Pro, and Team tiers. No hidden fees. Transparent feature gating.

10. **Privacy policy & cookie consent** — GDPR compliance. Cookie consent banner. Privacy policy page. Only essential cookies for auth.

## Should Have (Important, Not Launch-Blocking)

1. **Custom domain support (Pro)** — Allow Pro users to serve their changelog on their own domain (e.g., `changelog.myapp.com`). Significant differentiator vs Beamer's $99+ tier.

2. **Embeddable "What's New" widget (Pro)** — JavaScript snippet users can add to their app. Shows a badge with unread updates count. Clicking opens a modal/sidebar with recent changelog entries. High-value feature for user engagement.

3. **Email subscriber notifications (Pro)** — Users can subscribe to a project's changelog. On new release, subscribers get a nicely formatted email. Simple email capture form on the public page.

4. **RSS feed** — Auto-generated RSS feed for each project's changelog. Power users and aggregators can subscribe. Free for all tiers.

5. **Changelog analytics** — View count per release, popular entries, geographic breakdown of readers. Available on Pro and Team.

6. **Auto-generation triggers** — Generate changelog automatically when: a new tag is pushed, a PR is merged to a specific branch, or on a schedule (weekly digest). GitHub webhook integration.

7. **Version tagging** — Detect semantic version tags (v1.2.3) and use them as release markers. Fall back to date-based grouping if no tags exist.

## Could Have (Post-Launch)

1. **GitLab integration** — Same features but for GitLab repositories. Expands addressable market significantly.
2. **Bitbucket integration** — Third major git hosting platform.
3. **Slack/Discord notifications** — Post new changelog entries to a channel when published.
4. **Team editorial workflow (Team)** — Multiple team members can draft, others review and approve before publishing.
5. **API access (Team)** — REST API for programmatic changelog management.
6. **Changelog themes** — Multiple visual themes for the public page (minimal, magazine, technical, etc.).
7. **Manual entry mode** — Create changelog entries without a connected repo (for no-code builders). Web editor only.
8. **Internationalization** — Multi-language support for changelog pages.
9. **Roadmap page** — "Coming soon" page alongside the changelog showing planned features.

## Won't Have (Explicitly Out of Scope for MVP)

1. **User feedback collection** — Canny/Frill territory. Not our core value prop. Stay focused on output (changelogs) not input (feedback).
2. **Full product management suite** — No roadmap planning, no feature voting, no sprint tracking. We do one thing well.
3. **Video embeds in changelogs** — Nice but complex. Text + images first.
4. **Native mobile app** — Web-only. PWA if needed.
5. **Self-hosted option** — Cloud-only for MVP. Self-hosted on long-term roadmap.
6. **AI tone/voice customization** — One good default tone. Customization is a Pro feature post-launch.
