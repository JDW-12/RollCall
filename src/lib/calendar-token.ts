import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { newToken } from "@/lib/ids";

/**
 * Crews created before calendar feeds existed get a token the first time settings is opened.
 * Server-only helper, not a server action: callers must already have authorised the viewer
 * (the settings page does, via requireCrewPage). Never export this from a "use server" file —
 * the token it returns is the credential for /cal/[token].
 */
export async function ensureCalendarToken(crewId: string): Promise<string> {
  const db = await getDb();
  const token = newToken();
  await db.update(schema.crews).set({ calendarToken: token }).where(and(eq(schema.crews.id, crewId), isNull(schema.crews.calendarToken)));
  return (await db.select({ t: schema.crews.calendarToken }).from(schema.crews).where(eq(schema.crews.id, crewId)).limit(1))[0]?.t ?? token;
}
