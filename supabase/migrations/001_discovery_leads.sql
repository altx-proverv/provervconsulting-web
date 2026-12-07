-- Discovery-call leads for provervconsulting.com
create table if not exists public.discovery_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  personal_email boolean not null default false,
  company text not null,
  website text not null,
  business_function text not null,
  challenge text not null,
  monthly_cost_range text,
  company_location text,
  fit_confirmed boolean not null default true,
  source_section text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  booked_at timestamptz,
  reminder_sent_at timestamptz
);

create index if not exists discovery_leads_followup_idx
  on public.discovery_leads (created_at)
  where fit_confirmed and booked_at is null and reminder_sent_at is null;

-- Server-only access: RLS on, no policies. The site uses the service role key server-side.
alter table public.discovery_leads enable row level security;
