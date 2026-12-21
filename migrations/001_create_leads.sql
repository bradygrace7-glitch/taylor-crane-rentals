create table if not exists leads (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  phone text not null,
  email text,
  job_city text not null,
  service text,
  tonnage text,
  lift_date text,
  details text not null,
  source_page text,
  user_agent text
);

create index if not exists leads_created_at_idx on leads (created_at desc);
