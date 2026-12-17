import "server-only";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db/client";
import { stripe, stripeConfigured } from "@/lib/stripe";

/**
 * Pull the latest account status from Stripe. Server-only helper, not a server action:
 * callers must already be authorised (organiser-checked action, organiser-gated settings
 * page, or the signature-verified Stripe webhook). Never export this from a "use server" file.
 */
export async function refreshStripe(crewId: string): Promise<void> {
  if (!stripeConfigured()) return;
  const db = await getDb();
  const crew = (await db.select().from(schema.crews).where(eq(schema.crews.id, crewId)).limit(1))[0];
  if (!crew?.stripeAccountId) return;
  try {
    const account = await stripe().accounts.retrieve(crew.stripeAccountId);
    await db.update(schema.crews).set({ stripeChargesEnabled: !!account.charges_enabled }).where(eq(schema.crews.id, crew.id));
  } catch (e) {
    console.error("stripe refresh failed", e);
  }
}
