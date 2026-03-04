# ResumeForge — User Flow

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Flow 1: First-Time User Tailors a Resume (No Account — Core Happy Path)

### Step 1: Landing Page
- **Screen:** `/` — marketing landing page
- **Content:** Hero: "Tailor your resume to any job in 60 seconds." Visual demo showing match score going from 52% to 89%. CTA: "Try It Free — No Signup"
- **Action:** Click CTA → scrolls to or navigates to `/tailor`

### Step 2: Upload Resume
- **Screen:** `/tailor` — the core tool page
- **Section 1:** "Upload Your Resume"
- **Options:** Drag & drop PDF/DOCX, click to browse, or "Paste as text" toggle
- **Parsing:** File uploads show a brief "Parsing your resume..." loader (2-3 seconds)
- **Result:** Parsed resume preview showing extracted sections (summary, experience, skills, education)
- **No account required** — this is the free, frictionless path

### Step 3: Paste Job Description
- **Section 2:** "Paste the Job Description"
- **Input:** Large textarea — user pastes full JD text
- **Parsing:** "Analyzing job requirements..." loader (1-2 seconds)
- **Result:** Extracted keywords shown as tags: "React.js", "TypeScript", "CI/CD", "Agile", "AWS"

### Step 4: View Match Score (Before)
- **Display:** Original ATS Match Score prominently displayed — e.g., "Your match: 54%"
- **Breakdown:** Keywords matched (green), keywords missing (red), keywords partially matched (yellow)
- **Emotional trigger:** The low score creates urgency: "I need to fix this"

### Step 5: Get Tailored Resume
- **Action:** Click "Tailor My Resume" button (prominent, animated)
- **Loading:** "Tailoring your resume..." with progress indicators (10-30 seconds for AI processing)
- **Result:** Side-by-side view: Original (left) vs Tailored (right)
  - Changed sections highlighted with diff markers
  - New match score prominently displayed — e.g., "Your match: 87% (+33)"
  - Keyword breakdown updated: previously red keywords now green

### Step 6: Aha Moment
- **The match score jump** (54% → 87%) is the aha moment
- **The rewritten bullets** that sound natural and highlight the right experience
- **The keyword breakdown** showing exactly what changed and why

### Step 7: Download
- **Action:** Click "Download PDF" or "Download DOCX"
- **Template selection:** Choose from 2-3 clean professional templates
- **Download:** Tailored resume downloads immediately
- **Upsell prompt:** "You have 2 free tailorings left this month. Upgrade to Pro for unlimited." (subtle, not blocking)

### Step 8: Return / Signup Prompt
- **After download:** "Want to save your resume and tailor more? Create a free account."
- **If they've used all 3 free tailorings:** "You've used your 3 free tailorings this month. Sign up for Pro ($4.99/mo) for unlimited."
- **No hard paywall on first visit** — always let them complete at least one full tailoring

---

## Flow 2: Returning User (Logged In)

### Step 1: Dashboard
- **Screen:** `/dashboard` — user's home
- **Content:**
  - Master resume(s) saved
  - Recent tailorings: job title, company, date, match score
  - Quick action: "New Tailoring" button
  - Subscription status (Free / Pro)

### Step 2: New Tailoring
- **Action:** Click "New Tailoring" → `/tailor`
- **Pre-filled:** Master resume already loaded (no re-upload needed)
- **Step:** Just paste JD → get tailored version → download
- **Speed:** ~30 seconds total (vs 60 seconds for first-time users who need to upload)

### Step 3: View History
- **Screen:** `/dashboard/history`
- **Content:** List of all past tailorings with job title, company (if provided), date, match score
- **Actions:** Re-download, view side-by-side comparison, re-tailor with updated resume

---

## Flow 3: Upgrade to Pro

### Step 1: Hit Free Limit
- **Trigger:** User attempts 4th tailoring in a month
- **Screen:** Upgrade modal on `/tailor`
- **Content:** "You've used your 3 free tailorings this month."
- **Options:** $4.99/mo, $39.99/yr (save 33%), $39.99 lifetime

### Step 2: Checkout
- **Action:** Click plan → Stripe Checkout (hosted page)
- **Flow:** Enter payment → success → redirect back to app
- **Result:** Pro badge on dashboard, unlimited tailorings unlocked

### Step 3: Manage Subscription
- **Screen:** `/dashboard/settings`
- **Actions:** View plan, update payment method, cancel subscription
- **Via:** Stripe Customer Portal (redirect)

---

## Flow 4: Cover Letter Generation (Should Have)

### Step 1: After Tailoring
- **Trigger:** After getting tailored resume, prompt: "Need a cover letter too?"
- **Action:** Click "Generate Cover Letter"

### Step 2: Customize
- **Options:** Tone selector (Professional / Conversational / Enthusiastic)
- **Generation:** AI creates cover letter based on tailored resume + JD (5-10 seconds)
- **Result:** Editable text preview

### Step 3: Download
- **Action:** Edit if needed → Download as PDF or copy to clipboard

---

## Screen Inventory (MVP)

| Screen | Route | Auth Required? | Notes |
|--------|-------|---------------|-------|
| Landing page | `/` | No | Marketing, SEO, CTA to tool |
| Resume tailoring tool | `/tailor` | No (free tier) | Core tool — upload, paste, tailor, download |
| Login / Sign up | `/login` | No | Email + Google OAuth |
| Dashboard | `/dashboard` | Yes | Saved resumes, history, subscription |
| Tailoring history | `/dashboard/history` | Yes | Past tailorings with re-download |
| Settings | `/dashboard/settings` | Yes | Account, subscription, data export, delete |
| Pricing | `/pricing` | No | Plan comparison, upgrade CTA |
| Privacy policy | `/privacy` | No | GDPR requirement |
| Terms of service | `/terms` | No | Legal |
| 404 | N/A | No | Custom not-found |

**Total screens:** 10

---

## Key UX Principles

1. **Zero-friction first use.** No signup, no account, no credit card. Upload, paste, get result.
2. **The match score is the hero.** Big, visual, prominent. The before/after score jump is what makes it shareable.
3. **Speed is the differentiator.** Under 60 seconds total, including upload and AI processing.
4. **Side-by-side comparison.** Original vs tailored makes the value immediately obvious.
5. **Soft paywall.** Free users get 3 full tailorings, not a crippled experience.
6. **Privacy messaging throughout.** "Auto-deleted after 30 days" visible during upload, not buried in policy.
