# Project Structure: FreelancerKit

## Directory Layout

```
projects/freelancerkit/app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── .env.example
├── .gitignore
│
├── public/
│   └── favicon.svg
│
└── src/
    ├── main.tsx                         # App entry point
    ├── App.tsx                          # Root component with router
    ├── index.css                        # Tailwind imports + CSS variables
    ├── vite-env.d.ts                    # Vite type declarations
    │
    ├── types/                           # Shared TypeScript types
    │   ├── client.ts                    # Client, ClientFormData
    │   ├── document.ts                  # Proposal, Contract, DocumentStatus
    │   ├── invoice.ts                   # Invoice, InvoiceItem, InvoiceStatus, Payment
    │   ├── project.ts                   # Project, Task, Column, TimeEntry
    │   └── profile.ts                   # Profile, Settings, ReminderConfig
    │
    ├── lib/                             # Shared utilities and configuration
    │   ├── supabase.ts                  # Supabase client initialization
    │   ├── constants.ts                 # App-wide constants (statuses, defaults, limits)
    │   ├── utils.ts                     # Formatting helpers (currency, dates, invoice numbers)
    │   ├── consent.ts                   # Cookie consent state management
    │   └── schemas.ts                   # Zod schemas for runtime validation
    │
    ├── components/                      # Shared UI components
    │   ├── ui/                          # Primitive UI components
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Textarea.tsx
    │   │   ├── Select.tsx
    │   │   ├── Badge.tsx
    │   │   ├── Card.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Spinner.tsx
    │   │   ├── EmptyState.tsx
    │   │   └── StatusBadge.tsx          # Reusable status indicator (Draft, Sent, Paid, etc.)
    │   │
    │   ├── layout/
    │   │   ├── AppLayout.tsx            # Authenticated app shell (sidebar + content)
    │   │   ├── Sidebar.tsx              # Navigation sidebar
    │   │   ├── Header.tsx               # Top bar with user menu
    │   │   └── PortalLayout.tsx         # Client portal layout (branded, minimal)
    │   │
    │   ├── CookieConsent.tsx            # GDPR cookie consent banner
    │   └── Providers.tsx                # React Query + Auth context wrapper
    │
    ├── features/                        # Feature-specific components and logic
    │   │
    │   ├── auth/
    │   │   ├── AuthForm.tsx             # Sign up / Sign in form
    │   │   ├── AuthGuard.tsx            # Route protection component
    │   │   └── useAuth.ts              # Auth state hook (Supabase Auth)
    │   │
    │   ├── clients/
    │   │   ├── ClientList.tsx           # Client list with search/filter
    │   │   ├── ClientCard.tsx           # Client preview card
    │   │   ├── ClientForm.tsx           # Add/edit client form
    │   │   ├── ClientDetail.tsx         # Client detail view with tabs
    │   │   └── useClients.ts           # Client CRUD operations (TanStack Query)
    │   │
    │   ├── documents/
    │   │   ├── DocumentEditor.tsx       # Rich text proposal/contract editor
    │   │   ├── DocumentList.tsx         # Proposals & contracts list
    │   │   ├── DocumentPreview.tsx      # Preview before sending
    │   │   ├── TemplateSelector.tsx     # Template picker (Web Dev, Design, etc.)
    │   │   ├── SignatureField.tsx       # Typed e-signature component
    │   │   ├── DocumentPDF.tsx          # PDF layout for proposals/contracts
    │   │   └── useDocuments.ts         # Document CRUD operations
    │   │
    │   ├── invoices/
    │   │   ├── InvoiceList.tsx          # Invoice list with status tabs
    │   │   ├── InvoiceEditor.tsx        # Invoice creation/editing form
    │   │   ├── InvoiceLineItems.tsx     # Line item rows with add/remove
    │   │   ├── InvoicePreview.tsx       # Invoice preview
    │   │   ├── InvoicePDF.tsx           # PDF layout for invoices
    │   │   ├── PaymentForm.tsx          # Record payment form
    │   │   ├── ReminderSettings.tsx     # Configure automatic reminders
    │   │   └── useInvoices.ts          # Invoice CRUD + payment operations
    │   │
    │   ├── projects/
    │   │   ├── ProjectBoard.tsx         # Kanban board view
    │   │   ├── ProjectColumn.tsx        # Single Kanban column
    │   │   ├── TaskCard.tsx             # Draggable task card
    │   │   ├── TaskDetail.tsx           # Task detail slide-over panel
    │   │   ├── TimeTracker.tsx          # Start/stop timer + manual entry
    │   │   ├── ProjectHeader.tsx        # Project title, progress, deadline
    │   │   └── useProjects.ts          # Project & task CRUD operations
    │   │
    │   ├── portal/
    │   │   ├── PortalDashboard.tsx      # Client portal main view
    │   │   ├── PortalProject.tsx        # Simplified project status view
    │   │   ├── PortalDocument.tsx       # Proposal/contract view for client
    │   │   ├── PortalInvoice.tsx        # Invoice view for client
    │   │   ├── PortalSignature.tsx      # Contract signing view
    │   │   └── usePortal.ts            # Portal data fetching (token-based)
    │   │
    │   ├── dashboard/
    │   │   ├── DashboardStats.tsx       # Revenue, outstanding, overdue cards
    │   │   ├── RecentActivity.tsx       # Activity feed
    │   │   ├── QuickActions.tsx         # Quick action buttons
    │   │   └── useDashboard.ts         # Dashboard aggregation queries
    │   │
    │   └── settings/
    │       ├── ProfileForm.tsx          # Business name, logo, defaults
    │       ├── ReminderConfig.tsx       # Reminder timing settings
    │       ├── DataExport.tsx           # Export all data as JSON
    │       ├── DeleteAccount.tsx        # Account deletion with confirmation
    │       └── useSettings.ts          # Settings CRUD operations
    │
    └── pages/                           # Route page components
        ├── LandingPage.tsx              # Public marketing page
        ├── AuthPage.tsx                 # Sign up / sign in
        ├── DashboardPage.tsx            # Main dashboard
        ├── ClientsPage.tsx              # Client list page
        ├── ClientDetailPage.tsx         # Single client page
        ├── DocumentEditorPage.tsx       # Proposal/contract editor page
        ├── InvoicesPage.tsx             # Invoice list page
        ├── InvoiceEditorPage.tsx        # Invoice editor page
        ├── ProjectBoardPage.tsx         # Project kanban page
        ├── PortalPage.tsx               # Client portal (public, token-based)
        ├── SettingsPage.tsx             # Settings page
        ├── PrivacyPage.tsx              # Privacy policy
        ├── TermsPage.tsx                # Terms of service
        └── NotFoundPage.tsx             # 404 page
```

---

## Architecture Decisions

### 1. Feature-Based Organization

Components are organized by feature domain (clients, invoices, projects, etc.) rather than by component type. Each feature folder contains its components, hooks, and any feature-specific utilities. This keeps related code co-located and makes it easy to find everything related to a feature.

Shared components live in `components/ui/` (primitives) and `components/layout/` (app structure).

### 2. Pages as Thin Wrappers

Page components in `pages/` are thin — they handle routing params, compose feature components, and set page titles. Business logic lives in feature hooks.

```tsx
// Example: InvoicesPage.tsx (thin wrapper)
function InvoicesPage() {
  return (
    <AppLayout>
      <InvoiceList />
    </AppLayout>
  );
}
```

### 3. Custom Hooks for Data Operations

Each feature has a `use[Feature].ts` hook that encapsulates all data operations using TanStack Query:

```tsx
// Example pattern
function useClients() {
  const list = useQuery({ queryKey: ['clients'], queryFn: fetchClients });
  const create = useMutation({ mutationFn: createClient, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }) });
  const update = useMutation({ ... });
  const archive = useMutation({ ... });
  return { list, create, update, archive };
}
```

### 4. Zustand for Cross-Feature State

TanStack Query handles server state (data from Supabase). Zustand handles UI state that spans features:

- **Active timer:** Which task is currently being timed
- **Sidebar state:** Collapsed/expanded
- **Notification badges:** Unread counts
- **Form drafts:** Unsaved form state for recovery

### 5. Client Portal as Separate Route Tree

The client portal (`/portal/*`) uses a completely different layout (`PortalLayout`) with no sidebar, no auth, and minimal navigation. It's designed as if it were a separate mini-app that happens to share the same codebase.

Portal data fetching uses the client's portal token instead of auth tokens. Supabase RLS policies allow read-only access when a valid portal token is provided.

### 6. PDF Generation Strategy

PDFs are generated client-side using `@react-pdf/renderer`. Each document type (invoice, proposal, contract) has a dedicated PDF component that receives typed props and renders a professional layout.

```tsx
// Example: InvoicePDF.tsx
function InvoicePDF({ invoice, profile }: InvoicePDFProps) {
  return (
    <Document>
      <Page size="A4">
        <View>...</View>
      </Page>
    </Document>
  );
}
```

### 7. Kanban Board Implementation

The project board uses `@dnd-kit` for accessible drag-and-drop:
- `ProjectBoard` manages column layout and drop zones
- `ProjectColumn` renders a single column with its tasks
- `TaskCard` is the draggable card component
- On drop, update the task's `column` and `position` fields in Supabase
- Optimistic updates via TanStack Query for instant feel

---

## Database Schema (Supabase PostgreSQL)

```sql
-- Freelancer profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT,
  logo_url TEXT,
  default_currency TEXT DEFAULT 'USD',
  default_payment_terms INTEGER DEFAULT 30,
  invoice_prefix TEXT DEFAULT 'INV',
  invoice_next_number INTEGER DEFAULT 1,
  reminder_enabled BOOLEAN DEFAULT true,
  reminder_days INTEGER[] DEFAULT '{3, 7, 14}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Clients
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  notes TEXT,
  portal_token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex'),
  archived BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Proposals and Contracts
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('proposal', 'contract')),
  title TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'signed')),
  template_used TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Invoices
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  document_id UUID REFERENCES documents(id) ON DELETE SET NULL,
  number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'overdue', 'partial', 'paid')),
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  tax_rate NUMERIC(5,2) DEFAULT 0,
  discount NUMERIC(10,2) DEFAULT 0,
  notes TEXT,
  sent_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Invoice line items
CREATE TABLE invoice_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity NUMERIC(10,2) NOT NULL DEFAULT 1,
  rate NUMERIC(10,2) NOT NULL,
  amount NUMERIC(10,2) GENERATED ALWAYS AS (quantity * rate) STORED,
  position INTEGER NOT NULL DEFAULT 0
);

-- Payments received
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  amount NUMERIC(10,2) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  method TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  document_id UUID REFERENCES documents(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'on_hold', 'cancelled')),
  columns JSONB NOT NULL DEFAULT '["To Do", "In Progress", "Review", "Done"]',
  start_date DATE,
  deadline DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tasks (Kanban cards)
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  column_name TEXT NOT NULL DEFAULT 'To Do',
  position INTEGER NOT NULL DEFAULT 0,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Time entries
CREATE TABLE time_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  duration_minutes INTEGER,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Signatures on contracts
CREATE TABLE signatures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id UUID NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  signer_name TEXT NOT NULL,
  signed_at TIMESTAMPTZ DEFAULT now(),
  ip_address TEXT
);

-- Indexes
CREATE INDEX idx_clients_user_id ON clients(user_id);
CREATE INDEX idx_clients_portal_token ON clients(portal_token);
CREATE INDEX idx_documents_user_client ON documents(user_id, client_id);
CREATE INDEX idx_documents_status ON documents(user_id, status);
CREATE INDEX idx_invoices_user_status ON invoices(user_id, status);
CREATE INDEX idx_invoices_client ON invoices(client_id);
CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoice_id);
CREATE INDEX idx_payments_invoice ON payments(invoice_id);
CREATE INDEX idx_projects_user ON projects(user_id);
CREATE INDEX idx_projects_client ON projects(client_id);
CREATE INDEX idx_tasks_project_column ON tasks(project_id, column_name, position);
CREATE INDEX idx_time_entries_task ON time_entries(task_id);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE signatures ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Users can only access their own data
CREATE POLICY "users_own_profiles" ON profiles FOR ALL USING (id = auth.uid());
CREATE POLICY "users_own_clients" ON clients FOR ALL USING (user_id = auth.uid());
CREATE POLICY "users_own_documents" ON documents FOR ALL USING (user_id = auth.uid());
CREATE POLICY "users_own_invoices" ON invoices FOR ALL USING (user_id = auth.uid());
CREATE POLICY "users_own_invoice_items" ON invoice_items FOR ALL
  USING (invoice_id IN (SELECT id FROM invoices WHERE user_id = auth.uid()));
CREATE POLICY "users_own_payments" ON payments FOR ALL
  USING (invoice_id IN (SELECT id FROM invoices WHERE user_id = auth.uid()));
CREATE POLICY "users_own_projects" ON projects FOR ALL USING (user_id = auth.uid());
CREATE POLICY "users_own_tasks" ON tasks FOR ALL
  USING (project_id IN (SELECT id FROM projects WHERE user_id = auth.uid()));
CREATE POLICY "users_own_time_entries" ON time_entries FOR ALL
  USING (task_id IN (SELECT id FROM tasks WHERE project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())));
CREATE POLICY "users_own_signatures" ON signatures FOR ALL
  USING (document_id IN (SELECT id FROM documents WHERE user_id = auth.uid()));

-- Portal access: clients can read their own data via portal token
-- These are SELECT-only policies using a custom function
CREATE OR REPLACE FUNCTION get_portal_client_id(token TEXT)
RETURNS UUID AS $$
  SELECT id FROM clients WHERE portal_token = token LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- Portal read policies (applied when user is not authenticated — anon role)
CREATE POLICY "portal_read_clients" ON clients FOR SELECT TO anon
  USING (portal_token = current_setting('request.headers')::json->>'x-portal-token');
CREATE POLICY "portal_read_documents" ON documents FOR SELECT TO anon
  USING (client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token'));
CREATE POLICY "portal_read_invoices" ON invoices FOR SELECT TO anon
  USING (client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token'));
CREATE POLICY "portal_read_invoice_items" ON invoice_items FOR SELECT TO anon
  USING (invoice_id IN (SELECT id FROM invoices WHERE client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token')));
CREATE POLICY "portal_read_projects" ON projects FOR SELECT TO anon
  USING (client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token'));
CREATE POLICY "portal_read_tasks" ON tasks FOR SELECT TO anon
  USING (project_id IN (SELECT id FROM projects WHERE client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token')));

-- Portal: clients can insert signatures on their own documents
CREATE POLICY "portal_sign_documents" ON signatures FOR INSERT TO anon
  WITH CHECK (document_id IN (SELECT id FROM documents WHERE client_id IN (SELECT id FROM clients WHERE portal_token = current_setting('request.headers')::json->>'x-portal-token')));
```

---

## Routing Structure

```tsx
// React Router v7 routes
<Routes>
  {/* Public routes */}
  <Route path="/" element={<LandingPage />} />
  <Route path="/auth" element={<AuthPage />} />
  <Route path="/privacy" element={<PrivacyPage />} />
  <Route path="/terms" element={<TermsPage />} />

  {/* Client Portal (public, token-based) */}
  <Route path="/portal/:clientId/:token" element={<PortalLayout />}>
    <Route index element={<PortalPage />} />
  </Route>

  {/* Authenticated routes */}
  <Route element={<AuthGuard />}>
    <Route element={<AppLayout />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/clients/:id" element={<ClientDetailPage />} />
      <Route path="/documents/new" element={<DocumentEditorPage />} />
      <Route path="/documents/:id" element={<DocumentEditorPage />} />
      <Route path="/invoices" element={<InvoicesPage />} />
      <Route path="/invoices/new" element={<InvoiceEditorPage />} />
      <Route path="/invoices/:id" element={<InvoiceEditorPage />} />
      <Route path="/projects/:id" element={<ProjectBoardPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Route>
  </Route>

  {/* 404 */}
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

---

## Build Order (Phase 5)

1. **Initialize project** — Vite + React + TypeScript + Tailwind + ESLint
2. **Types** — All TypeScript interfaces in `types/`
3. **Lib** — Supabase client, constants, utils, schemas, consent
4. **UI components** — Button, Input, Card, Modal, Badge, etc.
5. **Layout** — AppLayout, Sidebar, Header, PortalLayout
6. **Auth** — AuthForm, AuthGuard, useAuth
7. **Clients** — Client CRUD, list, detail, form
8. **Documents** — Proposal/contract editor, templates, preview, PDF
9. **Invoices** — Invoice editor, line items, list, preview, PDF, payments
10. **Projects** — Kanban board, tasks, drag-and-drop, time tracker
11. **Dashboard** — Stats, activity feed, quick actions
12. **Client Portal** — Portal dashboard, project view, document view, invoice view, signing
13. **Settings** — Profile, reminders, data export, delete account
14. **Pages** — Landing, privacy, terms, 404
15. **GDPR** — Cookie consent, consent storage
16. **Polish** — Empty states, loading states, error handling, responsive tweaks

---

## Environment Variables

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

No server-side secrets needed for MVP — all auth is handled by Supabase client-side.

Stripe keys will be added when payment integration (Should Have feature) is built:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_...
```
