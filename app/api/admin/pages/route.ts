import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { pageInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET() {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const result = await pool.query("SELECT * FROM cms_pages ORDER BY updated_at DESC LIMIT 300");
  return Response.json({ pages: result.rows });
}

export async function POST(request: NextRequest) {
  const session = await requireRole(["admin","editor"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const parsed = pageInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message || "Invalid page data." }, { status: 400 });
  const p = parsed.data;
  const result = await pool.query(
    "INSERT INTO cms_pages (slug,title,excerpt,body,seo_title,seo_description,created_by,updated_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$7) RETURNING *",
    [p.slug,p.title,p.excerpt,p.body,p.seo_title,p.seo_description,session.user.id]
  );
  await writeAudit(session.user.id,"page_created","page",result.rows[0].id,{slug:p.slug});
  return Response.json({ page: result.rows[0] }, { status: 201 });
}
