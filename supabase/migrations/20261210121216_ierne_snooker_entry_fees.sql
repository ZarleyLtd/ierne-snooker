-- Entry fees per competition (feedback-2026-12-10 item 3).
-- competitions.entry_fee_cents: the fee for the comp, the default amount when a payment is recorded.
-- entry_fees: one row per player per competition, recorded on the admin Entry Fees page.
-- Read and written only by the ierne-api Edge Function (admin actions); not exposed via PostgREST.

alter table ierne_snooker.competitions
  add column if not exists entry_fee_cents integer
    check (entry_fee_cents is null or entry_fee_cents >= 0);

create table if not exists ierne_snooker.entry_fees (
  competition_id    text not null references ierne_snooker.competitions (competition_id) on delete cascade,
  player_id         text not null references ierne_snooker.players (player_id) on delete cascade,
  paid              boolean not null default false,
  amount_cents      integer check (amount_cents is null or amount_cents >= 0),
  paid_on           date,
  method            text check (method is null or method in ('cash', 'bank_transfer', 'revolut', 'card', 'other')),
  paid_by_player_id text references ierne_snooker.players (player_id) on delete set null,
  paid_by_name      text check (paid_by_name is null or length(paid_by_name) <= 100),
  note              text check (note is null or length(note) <= 500),
  recorded_by       text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  primary key (competition_id, player_id)
);

alter table ierne_snooker.entry_fees enable row level security;
