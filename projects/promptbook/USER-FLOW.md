# Promptbook — User Flow

## Primary Flow: New User → First Prompt Saved → Aha Moment

**Goal:** Get from landing page to having your first prompt saved and copied, with zero friction.

```
1. [Landing Page]
   - Headline: "Your AI prompts, organized. Always one click away."
   - Demo: animated mockup of the search bar — user types "blog" → prompt appears → copy click → clipboard animation
   - CTA: "Start for free — no account needed" (large, primary button)
   - Below CTA: "Already have an account? Sign in"
   - Social proof: "Join 12,000+ AI users who stopped re-typing their best prompts"
   
   → User clicks "Start for free"

2. [App — First Visit (No Account)]
   - Empty library state with friendly illustration and message:
     "Your prompt library is empty. Add your first prompt to get started."
   - [+ Add Prompt] button (primary, large)
   - Starter prompts suggestion: "Need inspiration? Try these popular prompts →" (shows 3 pre-made examples)
   
   → User clicks [+ Add Prompt]

3. [New Prompt Modal / Slide-in Panel]
   - Title field: "Prompt name" (required)
   - Body field: "Paste your prompt here" (required, multiline, monospace font)
   - Tags field: type to add tags (auto-suggest: chatgpt, claude, midjourney, etc.)
   - AI Model: [dropdown: ChatGPT, Claude, Gemini, Midjourney, General, Custom]
   - Description: optional — "When to use this prompt"
   - [Save Prompt] button
   
   → User fills in and saves

4. [Library — One Prompt Saved]
   - The prompt appears as a card in the library
   - Prominent [Copy] button on the card
   - User clicks Copy → the prompt text copies to clipboard
   - Button shows checkmark for 1.5s: "Copied!"
   - User pastes it into ChatGPT → gets a great result
   
   → AHA MOMENT: "This is exactly what I needed."
   
   → User adds more prompts
```

---

## Flow B: Free Tier → Account Creation (Sync Trigger)

```
After saving 3-5 prompts (localStorage):

5. [Persistent banner in library, non-intrusive]
   "Your prompts are saved in this browser. Create a free account to sync across all your devices."
   [Create free account] [Not now]
   
   → If "Not now": banner collapses, shown again after 5 more prompts
   → If "Create free account": → Sign up modal

6. [Sign Up]
   - [Continue with Google] (primary, large — OAuth)
   - Or: Email + password
   - "By signing up you agree to our Terms and Privacy Policy"
   
   → On success: all localStorage prompts auto-migrate to cloud (show progress)
   → Toast: "All your prompts are now synced! ✓"
```

---

## Flow C: Returning Power User (Daily Use)

```
7. [Open Promptbook]
   - Lands directly in library (auto-sign-in via session)
   - Keyboard shortcut: Cmd+K opens search
   
8. [Search Flow]
   - Types "blog intro" → sees matching prompts instantly (< 100ms)
   - Clicks the card → [Copy] button → pastes into ChatGPT
   
   Total time from app open to prompt in clipboard: < 8 seconds
   This is the core loop that drives daily retention.
```

---

## Flow D: Limit Hit → Pro Upgrade

```
When user tries to add their 51st prompt:

9. [Upgrade gate]
   - Modal: "You've reached the 50 prompt limit for the free plan"
   - Shows what Pro offers: unlimited prompts, folders, version history, CSV/JSON import
   - Two options: [Upgrade to Pro — $4/month] or [Try annual ($36/year — save 25%)]
   
10. [Stripe Checkout]
    - Stripe hosted checkout (secure, minimal)
    → On success: prompt limit removed, Pro badge in sidebar
    → Toast: "You're on Pro! No more limits."
```

---

## Flow E: Import from Notion/Google Docs

```
11. [Import Prompts — /import]
    - Drag-and-drop or file picker for CSV or JSON
    - If CSV: column mapper (which column is title? which is body? which is tags?)
    - Preview: table showing first 10 rows with mapped columns
    - [Import X prompts] button → progress bar
    → Toast: "Successfully imported 47 prompts!"
    → Library now has all imported prompts
```

---

## Flow F: Public Profile Creation

```
12. [Settings → Profile → Public Profile]
    - Username field (becomes URL: promptbook.io/[username])
    - Display name
    - Optional bio
    - Toggle: "Make my profile public" (default off)
    
13. [Per-Prompt Visibility]
    - On each prompt card: three-dot menu → "Make public" / "Keep private"
    - Public prompts appear on the user's public profile page
    
14. [Public Profile Page — /[username]]
    - Clean, read-only view of their public prompts
    - Visitor sees: title, description, tags, model, [Copy] button
    - If visitor is logged in: [+ Add to my library] button
    - If not logged in: copy still works, but a prompt to sign up appears after copying
```

---

## Screen Inventory

| Screen | Route | Auth Required | Notes |
|--------|-------|---------------|-------|
| Landing | / | No | Hero + demo animation + CTA |
| App / Library | /app | No (localStorage mode) | Main prompt library |
| New Prompt | /app?new=true | No | Modal overlay on library |
| Import | /app/import | No (free import, requires account to save) | CSV/JSON importer |
| Sign In | /signin | No | Google OAuth + email |
| Sign Up | /signup | No | Google OAuth + email |
| Pricing | /pricing | No | Pro vs Free comparison |
| Settings | /app/settings | Yes | Account, subscription, export, delete account |
| Public Profile | /[username] | No | Read-only public prompt gallery |
| Privacy | /privacy | No | GDPR required |
| 404 | /404 | No | Custom illustrated error page |

---

## Aha Moment Definition

**The aha moment:** The first time a user opens Promptbook, types 2-3 characters into search, sees their exact prompt appear instantly, clicks Copy, and pastes it into ChatGPT in under 8 seconds.

**Before Promptbook:** 3-5 minutes to find a prompt (Google Doc → search → scroll → copy → back to ChatGPT)

**With Promptbook:** < 8 seconds

**Design implication:** Search speed is the product. The Cmd+K search interface must be instant (< 50ms response). The library must be fast to navigate with keyboard.
