import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";

export const runtime = "nodejs";
const defaults = { siteTitle: "Wajir West Public Information Portal", heroTitle: "A clearer view of Wajir West.", heroLead: "A central public information portal for documented constituency development records, parliamentary activity and proposed programmes.", footerNote: "Evidence-led public information. All records should be independently verifiable." };

export async function GET() {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const result = await pool.query("SELECT key,value FROM cms_settings");
  const settings = { ...defaults, ...Object.fromEntries(result.rows.map((r) => [r.key,r.value])) };
  return Response.json({ settings });
}

export async function PUT(request: NextRequest) {
  const session = await requireRole(["admin"]);
  if (!session) return Response.json({ error: "Administrator permission required." }, { status: 403 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid settings." }, { status: 400 });
  const allowed = ["siteTitle","heroTitle","heroLead","footerNote"];
  for (const key of allowed) {
    if (typeof body[key] !== "string" || body[key].length > 1200) return Response.json({ error: `Invalid ${key}.` }, { status: 400 });
    await pool.query("INSERT INTO cms_settings (key,value,updated_by,updated_at) VALUES ($1,$2::jsonb,$3,now()) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value,updated_by=EXCLUDED.updated_by,updated_at=now()",[key,JSON.stringify(body[key]),session.user.id]);
  }
  await writeAudit(session.user.id,"site_settings_updated","settings",null,{keys:allowed});
  return Response.json({ success: true });
}
