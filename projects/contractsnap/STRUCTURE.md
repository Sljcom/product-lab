# Project Structure: ContractSnap

> Architecture and directory layout for the dead-simple contract builder

**Date:** 2026-02-17
**Phase:** 4 — Design & Feature Planning

---

## Directory Layout

```
projects/contractsnap/app/
├── public/
│   ├── favicon.ico
│   └── og-image.png                   # Open Graph image for social sharing
│
├── src/
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx                 # Root layout (fonts, providers, analytics)
│   │   ├── page.tsx                   # Landing page (/)
│   │   ├── globals.css                # Tailwind imports + custom CSS
│   │   │
│   │   ├── (auth)/                    # Auth route group (no sidebar)
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── layout.tsx             # Centered auth layout
│   │   │
│   │   ├── (app)/                     # Authenticated app route group (with sidebar)
│   │   │   ├── layout.tsx             # App shell: sidebar + main content
│   │   │   ├── dashboard/page.tsx     # Dashboard overview
│   │   │   ├── onboarding/page.tsx    # Business profile setup (first-time)
│   │   │   ├── contracts/
│   │   │   │   ├── page.tsx           # Contracts list
│   │   │   │   ├── new/
│   │   │   │   │   ├── page.tsx       # Template selection
│   │   │   │   │   └── [template]/
│   │   │   │   │       ├── page.tsx   # Contract builder (guided form)
│   │   │   │   │       └── ContractBuilder.tsx  # Client component
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx       # Contract detail view
│   │   │   ├── clients/
│   │   │   │   ├── page.tsx           # Clients list
│   │   │   │   └── [id]/page.tsx      # Client detail
│   │   │   └── settings/
│   │   │       ├── page.tsx           # Settings page
│   │   │       └── SettingsForm.tsx   # Client component for settings
│   │   │
│   │   ├── (public)/                  # Public pages (no auth, minimal layout)
│   │   │   ├── layout.tsx             # Minimal header layout
│   │   │   ├── privacy/page.tsx       # Privacy policy
│   │   │   └── c/
│   │   │       └── [token]/
│   │   │           ├── page.tsx       # Public contract view + signing
│   │   │           ├── SigningView.tsx # Client signing component
│   │   │           └── signed/page.tsx # Signing confirmation
│   │   │
│   │   └── api/
│   │       ├── contracts/
│   │       │   └── [id]/
│   │       │       └── pdf/route.ts   # PDF generation endpoint
│   │       ├── sign/route.ts          # Signature submission endpoint
│   │       └── cron/
│   │           └── expire/route.ts    # Contract expiration cron job
│   │
│   ├── components/                    # Shared UI components
│   │   ├── ui/                        # Base UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Badge.tsx              # Status badges
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── EmptyState.tsx         # Reusable empty state with illustration slot
│   │   │   └── LoadingSpinner.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx            # Desktop sidebar navigation
│   │   │   ├── MobileNav.tsx          # Mobile bottom tab navigation
│   │   │   ├── Header.tsx             # Top header bar
│   │   │   └── Footer.tsx             # Landing page footer
│   │   │
│   │   ├── contracts/
│   │   │   ├── ContractCard.tsx       # Contract list item card
│   │   │   ├── ContractPreview.tsx    # Live contract preview (rendered)
│   │   │   ├── StatusBadge.tsx        # Contract status badge component
│   │   │   ├── TemplateCard.tsx       # Template selection card
│   │   │   ├── SignatureCanvas.tsx    # E-signature drawing canvas
│   │   │   └── AuditTrail.tsx        # Audit trail timeline display
│   │   │
│   │   ├── clients/
│   │   │   ├── ClientCard.tsx         # Client list item
│   │   │   ├── ClientSelect.tsx       # Client dropdown selector
│   │   │   └── ClientForm.tsx         # Add/edit client form
│   │   │
│   │   ├── illustrations/             # Custom SVG illustrations
│   │   │   ├── Logo.tsx               # ContractSnap logo/wordmark
│   │   │   ├── EmptyContracts.tsx     # Empty contracts list illustration
│   │   │   ├── EmptyClients.tsx       # Empty clients list illustration
│   │   │   ├── SigningSuccess.tsx     # Contract signed illustration
│   │   │   ├── NotFound.tsx           # 404 illustration
│   │   │   ├── ExpiredContract.tsx    # Expired contract illustration
│   │   │   └── FirstContract.tsx      # Dashboard empty state illustration
│   │   │
│   │   └── gdpr/
│   │       ├── CookieConsent.tsx      # Cookie consent banner
│   │       └── PrivacyContent.tsx     # Privacy policy content
│   │
│   ├── lib/                           # Utilities and business logic
│   │   ├── supabase/
│   │   │   ├── client.ts             # Supabase browser client
│   │   │   ├── server.ts             # Supabase server client (cookies)
│   │   │   └── middleware.ts          # Supabase auth middleware
│   │   │
│   │   ├── actions/                   # Server Actions
│   │   │   ├── contracts.ts           # CRUD for contracts
│   │   │   ├── clients.ts            # CRUD for clients
│   │   │   ├── profile.ts            # Profile management
│   │   │   ├── signing.ts            # Signature handling
│   │   │   └── account.ts            # GDPR: export data, delete account
│   │   │
│   │   ├── templates/                 # Contract template definitions
│   │   │   ├── index.ts              # Template registry
│   │   │   ├── nda.ts                # NDA template schema + content generator
│   │   │   ├── service.ts            # Service agreement template
│   │   │   ├── sow.ts                # Scope of work template
│   │   │   ├── consulting.ts         # Consulting agreement template
│   │   │   └── general.ts            # General service contract template
│   │   │
│   │   ├── pdf/
│   │   │   ├── ContractDocument.tsx   # @react-pdf/renderer contract layout
│   │   │   └── generate.ts           # PDF generation utility
│   │   │
│   │   ├── email/
│   │   │   ├── send-contract.ts      # Send contract for signing
│   │   │   ├── send-signed-copy.ts   # Send signed PDF to both parties
│   │   │   └── templates/
│   │   │       ├── contract-invite.tsx # Email: sign this contract
│   │   │       └── signed-copy.tsx    # Email: here's your signed contract
│   │   │
│   │   ├── validations/              # Zod schemas
│   │   │   ├── contract.ts
│   │   │   ├── client.ts
│   │   │   └── profile.ts
│   │   │
│   │   ├── types.ts                   # Shared TypeScript types
│   │   ├── constants.ts               # App constants (plan limits, etc.)
│   │   └── utils.ts                   # Utility functions (formatting, etc.)
│   │
│   └── middleware.ts                  # Next.js middleware (auth redirect, rate limiting)
│
├── supabase/
│   └── schema.sql                     # Full database schema + RLS + indexes
│
├── .env.local.example                 # Environment variable template
├── next.config.ts
├── tailwind.config.ts                 # Custom theme (teal palette, fonts, etc.)
├── tsconfig.json                      # Strict TypeScript config
├── package.json
└── README.md                          # -> symlink or copy of project README
```

---

## Key Architecture Decisions

### Route Groups
- `(auth)` — Login/signup pages with centered layout, no sidebar
- `(app)` — Authenticated pages with sidebar navigation
- `(public)` — Public pages with minimal header (contract signing, privacy)

### Template System
Each contract template is defined in `lib/templates/[type].ts` as:
- A Zod schema defining the form fields
- A content generator function that takes form data and produces structured JSONB
- Display metadata (name, description, icon, category)

This allows adding new templates by creating a new file — no changes to the builder UI.

### Contract Content Storage
Contracts store their content as a JSONB field containing structured data (not raw text). This allows:
- Re-rendering contracts with different formatting
- Extracting specific fields for analytics
- Version-safe migration of contract content

### Signature Flow
1. Provider signs when creating (optional — can sign later)
2. Contract sent to client with unique public token
3. Client views contract at `/c/[token]`
4. Client draws signature on canvas → exported as PNG data URL
5. Server Action: upload PNG to Supabase Storage, update contract record
6. Both parties receive signed PDF via email

### PDF Generation
- Uses `@react-pdf/renderer` with React components defining the layout
- Runs server-side in API route (`/api/contracts/[id]/pdf`)
- Returns PDF as `application/pdf` response
- Same component renders the on-screen preview (with HTML) and the PDF (with react-pdf)

---

## Estimated File Count

| Category | Files | Lines (est.) |
|----------|-------|-------------|
| Pages & layouts | 18 | ~1,500 |
| Shared components | 22 | ~2,000 |
| Illustrations (SVG) | 7 | ~700 |
| Server actions | 5 | ~600 |
| Templates | 6 | ~800 |
| PDF generation | 2 | ~300 |
| Email templates | 3 | ~200 |
| Validation schemas | 3 | ~150 |
| Utilities & types | 5 | ~300 |
| Config files | 5 | ~150 |
| **Total** | **~76** | **~6,700** |
