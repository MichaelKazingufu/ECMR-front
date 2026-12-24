import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { aidRequests } from "@/db/schema";
import { encrypt, trackingNumber } from "@/lib/crypto";
import { aidSchema } from "@/lib/validation";

export const runtime = "nodejs";

// Limitation de débit simple en mémoire (5 demandes / heure / IP).
// En production multi-instances, la remplacer par Redis ou la règle Cloudflare.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const parsed = aidSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { needType, province, description, contactChannel, contactValue, name } = parsed.data;

  try {
    const tracking = trackingNumber();
    // Aucune donnée de la demande n'est écrite dans les journaux du serveur.
    await getDb().insert(aidRequests).values({
      tracking,
      needType,
      province,
      payloadEnc: encrypt(JSON.stringify({ description, contactChannel, contactValue, name })),
    });
    return NextResponse.json({ tracking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
