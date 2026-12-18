create table public.impulse_webpay (
  buy_order text primary key,
  session_id uuid unique not null,
  token_hash text unique not null,
  amount integer not null check(amount > 0),
  cart jsonb not null,
  live boolean not null,
  state text not null default 'pending' check(state in ('pending','processing','paid','failed','cancelled')),
  "authorization" text,
  paid_at timestamptz,
  created_at timestamptz default now() not null
);
alter table public.impulse_webpay enable row level security;
revoke all on public.impulse_webpay from public, anon, authenticated;
grant select,insert,update on public.impulse_webpay to service_role;
