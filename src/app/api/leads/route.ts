import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

/**
 * Public lead capture — the contact form's backend. Every submission is
 * persisted as a Lead row and triaged in the admin panel. Validation
 * mirrors the client form; the response never leaks internals.
 */
export async function POST(req: Request) {
  const db = getDb();
  try {
    const body = (await req.json()) as Record<string, unknown> | null;
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const budget = String(body?.budget ?? "").trim();
    const details = String(body?.details ?? "").trim();

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !service ||
      !budget ||
      details.length < 10
    ) {
      return NextResponse.json(
        { ok: false, error: "invalid" },
        { status: 400 }
      );
    }

    await db.lead.create({
      data: { name, email, service, budget, details },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "server" },
      { status: 500 }
    );
  }
}
