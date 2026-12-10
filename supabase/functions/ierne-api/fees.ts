// Entry fees: which entrants of a competition have paid, and the competition's fee
// (the default amount when a payment is recorded). Admin only: the actions are in
// ADMIN_POST_ACTIONS and index.ts checks the admin token / admin account first.
// Tables: ierne_snooker.entry_fees, ierne_snooker.competitions.entry_fee_cents
// (migration 20261210121216_ierne_snooker_entry_fees.sql).

import { ApiError } from "./accounts.ts";

// deno-lint-ignore no-explicit-any
type Sql = any;
type Data = Record<string, unknown>;

export const FEE_ACTIONS = new Set([
  "getEntryFees",
  "saveEntryFee",
  "setCompetitionEntryFee",
]);

export const FEE_METHODS = ["cash", "bank_transfer", "revolut", "card", "other"] as const;

/** Largest fee or payment accepted, in cents (€10,000). */
const MAX_CENTS = 1_000_000;

function str(v: unknown): string {
  return v == null ? "" : String(v).trim();
}

function requireText(data: Data, key: string, label: string): string {
  const v = str(data[key]);
  if (!v) throw new ApiError(`${label} is required`);
  return v;
}

function optText(v: unknown, max: number, label: string): string | null {
  const s = str(v);
  if (!s) return null;
  if (s.length > max) throw new ApiError(`${label} is too long (at most ${max} characters)`);
  return s;
}

/** Cents from a number or numeric string; blank means none. */
export function optCents(v: unknown, label: string): number | null {
  if (v == null || str(v) === "") return null;
  const n = Number(v);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0 || n > MAX_CENTS) {
    throw new ApiError(`${label} must be an amount between €0 and €${MAX_CENTS / 100}`);
  }
  return n;
}

function optDate(v: unknown): string | null {
  const s = str(v);
  if (!s) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || Number.isNaN(Date.parse(s + "T00:00:00Z"))) {
    throw new ApiError("Date paid must be a date (YYYY-MM-DD)");
  }
  return s;
}

function optMethod(v: unknown): string | null {
  const s = str(v).toLowerCase();
  if (!s) return null;
  if (!(FEE_METHODS as readonly string[]).includes(s)) throw new ApiError("Unknown payment method");
  return s;
}

async function loadComp(sql: Sql, compId: string) {
  const rows = await sql`
    select competition_id, name, competition_type, entry_fee_cents
      from ierne_snooker.competitions where competition_id = ${compId}`;
  if (!rows.length) throw new ApiError("Competition not found", 404);
  return rows[0] as {
    competition_id: string;
    name: string;
    competition_type: string;
    entry_fee_cents: number | null;
  };
}

async function getEntryFees(sql: Sql, data: Data) {
  const compId = requireText(data, "compId", "Competition");
  const comp = await loadComp(sql, compId);
  const entrants = await sql`
    select p.player_id, p.player_name,
           f.paid, f.amount_cents, to_char(f.paid_on, 'YYYY-MM-DD') as paid_on, f.method,
           f.paid_by_player_id, pb.player_name as paid_by_player_name, f.paid_by_name,
           f.note, f.recorded_by, f.updated_at
      from (select distinct player_id from ierne_snooker.competition_players
             where competition_id = ${compId}) cp
      join ierne_snooker.players p on p.player_id = cp.player_id
      left join ierne_snooker.entry_fees f
        on f.competition_id = ${compId} and f.player_id = cp.player_id
      left join ierne_snooker.players pb on pb.player_id = f.paid_by_player_id
     -- real players only: no bye or bracket placeholders (wo:/lo:)
     where p.player_id <> 'bye' and p.player_id not like 'wo:%' and p.player_id not like 'lo:%'
     order by lower(p.player_name)`;
  const players = await sql`
    select player_id, player_name from ierne_snooker.players p
     where p.active
       and p.player_id <> 'bye' and p.player_id not like 'wo:%' and p.player_id not like 'lo:%'
     order by lower(player_name)`;
  // deno-lint-ignore no-explicit-any
  const rows = entrants as any[];
  return {
    success: true,
    compId: comp.competition_id,
    name: comp.name,
    entryFeeCents: comp.entry_fee_cents,
    entrants: rows.map((r) => ({
      playerId: r.player_id,
      playerName: r.player_name,
      paid: !!r.paid,
      amountCents: r.amount_cents,
      paidOn: r.paid_on,
      method: r.method,
      paidByPlayerId: r.paid_by_player_id,
      paidByPlayerName: r.paid_by_player_name,
      paidByName: r.paid_by_name,
      note: r.note,
      recordedBy: r.recorded_by,
      updatedAt: r.updated_at,
    })),
    // deno-lint-ignore no-explicit-any
    players: (players as any[]).map((r) => ({ playerId: r.player_id, playerName: r.player_name })),
  };
}

async function saveEntryFee(sql: Sql, data: Data, recordedBy: string) {
  const compId = requireText(data, "compId", "Competition");
  const playerId = requireText(data, "playerId", "Player");
  await loadComp(sql, compId);
  const entrant = await sql`
    select 1 from ierne_snooker.competition_players
     where competition_id = ${compId} and player_id = ${playerId} limit 1`;
  if (!entrant.length) throw new ApiError("That player isn't in this competition", 404);

  const paid = data.paid === true || data.paid === "true";
  const amountCents = optCents(data.amountCents, "Amount");
  const paidOn = optDate(data.paidOn);
  const method = optMethod(data.method);
  let paidByPlayerId = optText(data.paidByPlayerId, 100, "Paid by");
  const paidByName = paidByPlayerId ? null : optText(data.paidByName, 100, "Paid by");
  const note = optText(data.note, 500, "Note");
  if (paidByPlayerId === playerId) paidByPlayerId = null; // paid for themselves
  if (paidByPlayerId) {
    const pb = await sql`select 1 from ierne_snooker.players where player_id = ${paidByPlayerId}`;
    if (!pb.length) throw new ApiError("The player who paid was not found", 404);
  }

  await sql`
    insert into ierne_snooker.entry_fees (
      competition_id, player_id, paid, amount_cents, paid_on, method,
      paid_by_player_id, paid_by_name, note, recorded_by
    ) values (
      ${compId}, ${playerId}, ${paid}, ${amountCents}, ${paidOn}, ${method},
      ${paidByPlayerId}, ${paidByName}, ${note}, ${recordedBy}
    )
    on conflict (competition_id, player_id) do update set
      paid = excluded.paid,
      amount_cents = excluded.amount_cents,
      paid_on = excluded.paid_on,
      method = excluded.method,
      paid_by_player_id = excluded.paid_by_player_id,
      paid_by_name = excluded.paid_by_name,
      note = excluded.note,
      recorded_by = excluded.recorded_by,
      updated_at = now()`;
  return await getEntryFees(sql, { compId });
}

async function setCompetitionEntryFee(sql: Sql, data: Data) {
  const compId = requireText(data, "compId", "Competition");
  await loadComp(sql, compId);
  const cents = optCents(data.entryFeeCents, "Entry fee");
  await sql`
    update ierne_snooker.competitions
       set entry_fee_cents = ${cents}, updated_at = now()
     where competition_id = ${compId}`;
  return { success: true, compId, entryFeeCents: cents };
}

/** Runs one fee action (the caller has checked admin access). Throws ApiError for the user. */
export async function dispatchFees(
  sql: Sql,
  action: string,
  data: Data,
  recordedBy: string,
): Promise<Record<string, unknown>> {
  switch (action) {
    case "getEntryFees": return await getEntryFees(sql, data);
    case "saveEntryFee": return await saveEntryFee(sql, data, recordedBy);
    case "setCompetitionEntryFee": return await setCompetitionEntryFee(sql, data);
    default: throw new ApiError(`Unknown action: ${action}`, 400);
  }
}
