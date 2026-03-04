# ResumeForge — Feature Plan (MoSCoW)

> Phase 4: Design & Feature Planning (2026-02-17)

---

## Must Have (MVP Core — Launch Blocking)

### 1. Resume Upload & Parsing
- Upload resume as PDF, DOCX, or paste plain text
- Parse resume into structured sections: contact info, summary, experience, education, skills, certifications
- Store parsed master resume for re-use across multiple tailoring sessions
- Support for 1-3 page resumes

### 2. Job Description Input
- Paste full job description text
- Optional: paste just the URL (stretch — may skip for MVP due to scraping complexity)
- AI extracts key requirements: skills, technologies, experience level, industry keywords, soft skills

### 3. AI Resume Tailoring (Core Feature)
- Compare master resume against job description
- Rewrite bullet points to naturally incorporate matching keywords
- Reorder skills section to prioritize JD-relevant skills
- Adjust summary/objective to target the specific role
- Output must sound human and natural — not keyword-stuffed or robotic
- Preserve factual accuracy — reframe experience, never fabricate it

### 4. Visual ATS Match Score
- Before tailoring: show original match score (0-100%)
- After tailoring: show improved match score
- Keyword breakdown: which JD keywords are matched, which are still missing
- Color-coded visual: red (< 50%), yellow (50-75%), green (> 75%)
- Score updates in real-time as user makes manual edits

### 5. Resume Download
- Download tailored resume as PDF (primary)
- Download as DOCX (secondary)
- Clean, professional formatting maintained
- Multiple template layouts (2-3 for MVP)

### 6. Free Tier (No Account Required)
- 3 resume tailorings per month without creating an account
- Full feature access (no feature gating — only volume gating)
- Guest usage tracked via browser fingerprint / localStorage token
- First-use experience requires zero signup friction

### 7. User Authentication
- Sign up / login with email + password or Google OAuth
- Supabase Auth for session management
- Account stores: master resume, tailoring history, subscription status
- Password reset flow

### 8. Subscription & Payment
- Stripe Checkout for Pro subscription ($4.99/mo, $39.99/yr, $39.99 lifetime)
- Stripe Customer Portal for subscription management (cancel, update payment)
- Webhook handling for subscription status changes
- Free tier to paid upgrade flow within the app

### 9. Privacy & GDPR Compliance
- Cookie consent banner (Accept / Reject equally visible)
- Privacy policy page at `/privacy`
- Resume data auto-deleted after 30 days of inactivity
- Resume data never used for AI model training — stated explicitly
- Account deletion removes all resumes and data
- Data export (all resumes + history as JSON)
- No analytics loaded before consent
- Minimal data collection: only what's needed for the service

### 10. Responsive Design
- Mobile-responsive (many users will try it on phone first via social media links)
- Optimized for desktop (primary editing experience)
- Touch-friendly file upload and form interactions

---

## Should Have (Important, Post-Launch Priority)

### 11. Cover Letter Generation
- Generate a tailored cover letter based on resume + job description
- Tone options: professional, conversational, enthusiastic
- Editable output before download
- Download as PDF or copy to clipboard

### 12. Tailoring History
- View past tailorings: which job + which resume version
- Re-download previous tailored resumes
- Compare multiple tailored versions side-by-side

### 13. Resume Version Management
- Save multiple master resume versions (e.g., "Frontend Focus", "Fullstack Focus", "Management Focus")
- Quick-switch between versions when tailoring

### 14. Keyword Suggestions
- After tailoring, suggest additional keywords the user could naturally incorporate
- "Power words" suggestions for bullet points
- Industry-specific keyword database

---

## Could Have (Nice-to-Have, Future Roadmap)

### 15. LinkedIn Profile Optimization
- Paste LinkedIn profile URL → analyze and suggest improvements
- Compare LinkedIn profile to target roles

### 16. Application Tracker (Lightweight)
- Track which jobs user applied to with which resume version
- Status: Applied / Interview / Offer / Rejected
- Simple kanban or list view

### 17. Resume Templates Marketplace
- Additional professional templates beyond the 2-3 built-in ones
- Premium templates for Pro users
- Industry-specific layouts (tech, finance, healthcare, creative)

### 18. Batch Tailoring
- Upload multiple job descriptions → get multiple tailored resumes in one session
- Bulk download as ZIP

### 19. AI Intensity Control
- Slider: "Conservative" to "Aggressive" for how much the AI rewrites
- Conservative: minimal changes, just keyword insertion
- Aggressive: full bullet point rewrites, summary rewrite

---

## Won't Have (Explicitly Out of Scope for MVP)

- **Job board / job search** — this is a resume tool, not a job board
- **Career coaching / career advice** — no AI career counselor
- **Interview preparation** — out of scope
- **Salary negotiation tools** — out of scope
- **Networking features** — no social features
- **Resume builder from scratch** — users must have an existing resume to upload
- **Video resume / portfolio** — text resumes only
- **Multi-language support** — English only for MVP
- **Browser extension** — web app only
- **Native mobile app** — responsive web is sufficient
- **Recruiter-side tools** — this is for job seekers only

---

## Feature Count Summary

| Priority | Count | Notes |
|----------|-------|-------|
| Must Have | 10 features | Core tailoring + auth + payments + GDPR |
| Should Have | 4 features | Cover letter, history, versions, keywords |
| Could Have | 5 features | LinkedIn, tracker, templates, batch, AI control |
| Won't Have | 11 items | Explicitly excluded to keep scope tight |
