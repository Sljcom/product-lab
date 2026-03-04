# Tech Stack: FreelancerKit

## Platform Decision

**React + Vite + TypeScript (SPA)**

FreelancerKit is a web application that does NOT need server-side rendering or SEO for its core product. The app lives behind authentication — dashboards, editors, and project boards don't need to be indexed by search engines. The only public-facing pages are:

1. **Landing page** (`/`) — could benefit from SSR/SEO, but a well-built SPA with proper meta tags and prerendering is sufficient for MVP
2. **Client portal** (`/portal/[id]/[token]`) — accessed via direct link, not discovered via search
3. **Privacy policy** (`/privacy`) and **Terms** (`/terms`) — static content

Since 95%+ of the app is authenticated SPA content, React + Vite is the right choice per CLAUDE.md rules. If SEO for the landing page becomes critical post-launch, we can add a static marketing site separately.

---

## Core Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 18 + Vite 6 | Fast builds, SPA fits the app, per CLAUDE.md rules |
| **Language** | TypeScript (strict mode) | `strict: true`, no `any`, no `unknown` without narrowing |
| **Styling** | TailwindCSS 4 + clsx | Per CLAUDE.md rules. clsx for conditional class composition |
| **Routing** | React Router 7 | Client-side routing for SPA, nested layouts |
| **State (local)** | useState / useReducer | Simple component state |
| **State (complex)** | Zustand | Client list, invoice state, UI state across components |
| **State (server)** | TanStack Query v5 | Data fetching, caching, optimistic updates, background sync |
| **Auth** | Supabase Auth | Email/password, magic link. Free tier covers MVP |
| **Database** | Supabase (PostgreSQL) | Free tier: 500MB, 50K rows. Row-level security for multi-tenancy |
| **File Storage** | Supabase Storage | Logo uploads, attachment storage. 1GB free |
| **Hosting** | Vercel | Static SPA hosting, edge functions if needed. Free tier |
| **PDF Generation** | @react-pdf/renderer | Client-side PDF generation for invoices, proposals, contracts |
| **Rich Text** | Tiptap | Headless rich text editor for proposals and contract content |
| **Drag & Drop** | @dnd-kit | Kanban board drag-and-drop (accessible, lightweight) |
| **Forms** | React Hook Form + Zod | Form management + runtime validation at boundaries |
| **Date/Time** | date-fns | Lightweight date formatting and manipulation |
| **Icons** | Lucide React | Consistent, lightweight icon set |

---

## Runtime Validation

Zod schemas at all system boundaries:

- **Supabase responses** — validate database query results match expected types
- **Form submissions** — validate user input before sending to Supabase
- **Client portal tokens** — validate URL parameters
- **Settings/preferences** — validate stored user configuration
- **CSV imports** — validate imported client data structure

---

## Authentication & Authorization

### Auth Flow
1. **Sign up/in:** Supabase Auth (email + password, magic link)
2. **Session management:** Supabase handles JWT tokens, refresh tokens
3. **Route protection:** Auth context wrapper, redirect unauthenticated users to `/auth`
4. **Row-Level Security (RLS):** All database tables have RLS policies — users can only access their own data

### Client Portal Auth
- No login required for clients
- Access via unique token in URL: `/portal/[clientId]/[token]`
- Token stored in database, rotatable by freelancer
- Token grants read-only access to that specific client's data
- Separate Supabase RLS policy for portal access (token-based, read-only)

---

## Database

### Supabase (PostgreSQL)

**Tables:**

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `profiles` | Freelancer profile & settings | user_id (FK to auth), business_name, logo_url, default_currency, invoice_prefix |
| `clients` | Client records | id, user_id, name, email, company, phone, notes, portal_token, archived |
| `documents` | Proposals & contracts | id, user_id, client_id, type (proposal/contract), title, content (JSON), status, template_used |
| `invoices` | Invoice records | id, user_id, client_id, document_id (optional link to proposal), number, status, due_date, tax_rate, discount, notes |
| `invoice_items` | Line items on invoices | id, invoice_id, description, quantity, rate, amount |
| `payments` | Payment records | id, invoice_id, amount, date, method, notes |
| `projects` | Project containers | id, user_id, client_id, document_id (optional), title, description, status, start_date, deadline |
| `tasks` | Project tasks (Kanban cards) | id, project_id, title, description, column, position, priority, due_date |
| `time_entries` | Time tracking per task | id, task_id, start_time, end_time, duration_minutes, notes |
| `reminders` | Scheduled invoice reminders | id, invoice_id, days_after_due, sent_at, status |
| `signatures` | Typed e-signatures on contracts | id, document_id, client_id, name, signed_at, ip_address |

**RLS Policies:**
- All tables: `user_id = auth.uid()` for CRUD
- Client portal: `clients.portal_token = [token_param]` for read-only access to related data
- Signatures: writable by anyone with valid portal token (for client signing)

**Indexes:**
- `clients(user_id)`, `clients(portal_token)`
- `invoices(user_id, status)`, `invoices(client_id)`
- `documents(user_id, client_id)`, `documents(status)`
- `tasks(project_id, column, position)`
- `time_entries(task_id)`

---

## PDF Generation Strategy

Using `@react-pdf/renderer` for client-side PDF generation:

- **Invoices:** Professional layout with freelancer branding, line items, totals, payment info
- **Proposals:** Cover page, scope sections, pricing table, terms
- **Contracts:** Full contract text with signature blocks

Benefits:
- No server-side rendering needed
- Works offline
- User sees the PDF instantly
- No third-party API costs

---

## Security Measures

| Concern | Solution |
|---------|----------|
| **Authentication** | Supabase Auth (bcrypt, JWT, secure sessions) |
| **Authorization** | Row-Level Security on all tables |
| **Data isolation** | RLS ensures users only see their own data |
| **Portal security** | Cryptographic random tokens, read-only access, no PII exposed beyond client's own data |
| **Input validation** | Zod schemas on all form inputs |
| **XSS** | React's default escaping + TipTap sanitization |
| **CSRF** | Supabase handles via auth tokens |
| **HTTPS** | Enforced by Vercel |
| **Secrets** | All API keys in environment variables, not in client code |
| **Rate limiting** | Supabase built-in rate limiting on auth endpoints |

---

## GDPR Compliance

| Requirement | Implementation |
|-------------|---------------|
| **Cookie consent** | Cookie consent banner (accept/reject equally visible). Only essential cookies (Supabase auth session) set before consent. |
| **Privacy policy** | `/privacy` page with clear data handling description |
| **Data export** | Settings → Export all data as JSON |
| **Account deletion** | Settings → Delete Account (cascading delete of all user data) |
| **Consent storage** | Store consent state in localStorage (functional — no consent needed) |
| **Analytics** | Deferred until consent given. None in MVP. |
| **Data minimization** | Only collect what's needed: name, email, business info. No tracking. |

---

## Development Tooling

| Tool | Purpose |
|------|---------|
| **ESLint** | Linting with React + TypeScript rules |
| **Prettier** | Code formatting |
| **TypeScript** | `strict: true` in tsconfig |
| **Git** | Version control with descriptive commits per feature |

---

## Estimated Free Tier Usage

| Service | Free Tier Limit | Expected MVP Usage |
|---------|----------------|-------------------|
| Supabase | 500MB DB, 1GB storage, 50K rows, 500K edge function invocations | Well within limits for first 1,000 users |
| Vercel | 100GB bandwidth, serverless functions | SPA static hosting, minimal |
| Cloudflare (optional) | Unlimited bandwidth | CDN for assets if needed |

**Total monthly cost at MVP launch: $0**

First costs appear when:
- Supabase free tier exceeded (~1,000+ active users) → $25/mo Pro plan
- Custom domain → $10-15/year
- Email sending (Resend) → free for first 3,000 emails/month

---

## Alternatives Considered & Rejected

| Option | Rejected Because |
|--------|-----------------|
| **Next.js** | App is 95% behind auth — SSR/SEO not needed for MVP. Added complexity not justified. |
| **Firebase** | Supabase offers better PostgreSQL features (RLS, complex queries) and aligns with CLAUDE.md |
| **Prisma** | Direct Supabase client is simpler for MVP. Prisma adds a layer we don't need yet. |
| **Redux** | Zustand is simpler, less boilerplate, sufficient for our state complexity |
| **Chakra UI / shadcn** | TailwindCSS is mandated by CLAUDE.md. Building our own components keeps bundle small. |
| **jsPDF** | @react-pdf/renderer produces better-looking PDFs with React components as templates |
| **Quill / Draft.js** | Tiptap is more modern, headless (style with Tailwind), and actively maintained |
