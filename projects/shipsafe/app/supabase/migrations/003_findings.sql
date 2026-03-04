-- Create findings table
create table public.findings (
  id uuid primary key default gen_random_uuid(),
  scan_id uuid not null references public.scans(id) on delete cascade,
  rule_id text not null,
  severity text not null check (severity in ('critical', 'warning', 'info')),
  title text not null,
  description text not null,
  impact text,
  fix_instructions text,
  fix_code text,
  file_name text,
  line_number integer,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.findings enable row level security;

-- Users can view findings of their own scans
create policy "Users can view own findings"
  on public.findings for select
  using (
    exists (
      select 1 from public.scans
      where scans.id = findings.scan_id
      and scans.user_id = auth.uid()
    )
  );

-- Anyone can insert findings for anonymous scans
create policy "Anyone can create findings"
  on public.findings for insert
  with check (true);

-- Index for scan findings
create index idx_findings_scan_id on public.findings(scan_id);
