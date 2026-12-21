import { sql } from "@/lib/db";

export function databaseConfigured(): boolean {
  return (process.env.DATABASE_URL?.trim() ?? "") !== "";
}

export type CallLogInput = {
  callSid: string;
  fromNumber: string;
  toNumber: string;
  forwardedTo: string;
  status: string;
};

export type CallUpdateInput = {
  callSid: string;
  parentCallSid?: string;
  fromNumber?: string;
  toNumber?: string;
  status?: string;
  durationSeconds?: number | null;
  recordingUrl?: string;
  recordingSid?: string;
};

export async function logInboundCall(input: CallLogInput): Promise<boolean> {
  if (!databaseConfigured()) return false;
  if (!input.callSid) {
    console.error("call log skipped: missing CallSid");
    return false;
  }
  try {
    await sql(
      `insert into calls (call_sid, from_number, to_number, forwarded_to, status, updated_at)
       values ($1, $2, $3, $4, $5, now())
       on conflict (call_sid) do update set
         from_number = excluded.from_number,
         to_number = excluded.to_number,
         forwarded_to = excluded.forwarded_to,
         status = excluded.status,
         updated_at = now()`,
      [
        input.callSid,
        input.fromNumber || null,
        input.toNumber || null,
        input.forwardedTo || null,
        input.status || null,
      ],
    );
    return true;
  } catch (error) {
    console.error("call storage failed", error);
    return false;
  }
}

export async function claimCallAlert(callSid: string, parentCallSid = ""): Promise<"claimed" | "duplicate" | "unavailable"> {
  if (!databaseConfigured()) return "unavailable";
  const sid = callSid || parentCallSid;
  if (!sid) return "unavailable";
  const parent = parentCallSid && parentCallSid !== sid ? parentCallSid : "";
  try {
    const claimed = await sql<{ call_sid: string }>(
      `update calls
         set alerted_at = now(), updated_at = now()
       where alerted_at is null
         and (call_sid = $1 or ($2 <> '' and call_sid = $2))
       returning call_sid`,
      [sid, parent],
    );
    if (claimed.length > 0) return "claimed";
    const existing = await sql<{ call_sid: string }>(
      `select call_sid from calls
        where call_sid = $1 or ($2 <> '' and call_sid = $2)
        limit 1`,
      [sid, parent],
    );
    return existing.length > 0 ? "duplicate" : "unavailable";
  } catch (error) {
    console.error("call alert claim failed", error);
    return "unavailable";
  }
}

export async function releaseCallAlert(callSid: string, parentCallSid = ""): Promise<void> {
  if (!databaseConfigured()) return;
  const sid = callSid || parentCallSid;
  if (!sid) return;
  const parent = parentCallSid && parentCallSid !== sid ? parentCallSid : "";
  try {
    await sql(
      `update calls
         set alerted_at = null, updated_at = now()
       where call_sid = $1 or ($2 <> '' and call_sid = $2)`,
      [sid, parent],
    );
  } catch (error) {
    console.error("call alert release failed", error);
  }
}

export async function updateCallLog(input: CallUpdateInput): Promise<boolean> {
  if (!databaseConfigured()) return false;
  const callSid = input.callSid || input.parentCallSid || "";
  if (!callSid) {
    console.error("call update skipped: missing CallSid");
    return false;
  }

  try {
    const updated = await sql<{ call_sid: string }>(
      `update calls set
         from_number = coalesce($2, from_number),
         to_number = coalesce($3, to_number),
         status = coalesce($4, status),
         duration_seconds = coalesce($5, duration_seconds),
         recording_url = coalesce($6, recording_url),
         recording_sid = coalesce($7, recording_sid),
         updated_at = now()
       where call_sid = $1
          or ($8 <> '' and call_sid = $8)
       returning call_sid`,
      [
        callSid,
        input.fromNumber || null,
        input.toNumber || null,
        input.status || null,
        input.durationSeconds ?? null,
        input.recordingUrl || null,
        input.recordingSid || null,
        input.parentCallSid || "",
      ],
    );
    if (updated.length > 0) return true;

    await sql(
      `insert into calls (call_sid, from_number, to_number, status, duration_seconds, recording_url, recording_sid, updated_at)
       values ($1, $2, $3, $4, $5, $6, $7, now())
       on conflict (call_sid) do update set
         from_number = coalesce(excluded.from_number, calls.from_number),
         to_number = coalesce(excluded.to_number, calls.to_number),
         status = coalesce(excluded.status, calls.status),
         duration_seconds = coalesce(excluded.duration_seconds, calls.duration_seconds),
         recording_url = coalesce(excluded.recording_url, calls.recording_url),
         recording_sid = coalesce(excluded.recording_sid, calls.recording_sid),
         updated_at = now()`,
      [
        input.parentCallSid || callSid,
        input.fromNumber || null,
        input.toNumber || null,
        input.status || null,
        input.durationSeconds ?? null,
        input.recordingUrl || null,
        input.recordingSid || null,
      ],
    );
    return true;
  } catch (error) {
    console.error("call update failed", error);
    return false;
  }
}
