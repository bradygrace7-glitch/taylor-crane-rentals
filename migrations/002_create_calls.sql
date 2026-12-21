create table if not exists calls (
  id serial primary key,
  call_sid text unique,
  from_number text,
  to_number text,
  forwarded_to text,
  status text,
  duration_seconds integer,
  recording_url text,
  recording_sid text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
