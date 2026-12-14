import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { pageInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await requireRole(["admin","editor"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  const parsed = pageInput.partial().safeParse(await request.json().catch(() => null));
  if (!parsed.success || !Object.keys(parsed.data || {}).length) return Response.json({ error: "Invalid page update." }, { status: 400 });
  const fields = parsed.data;
  const allowed = ["slug","title","excerpt","body","seo_title","seo_description"] as const;
  const values: unknown[] = [];
  const sets = allowed.filter((key) => fields[key] !== undefined).map((key) => { values.push(fields[key]); return `${key} = $${values.length}`; });
  values.push(session.user.id); sets.push(`updated_by = $${values.length}`);
  values.push(id);
  const result = await pool.query(`UPDATE cms_pages SET ${sets.join(", ")}, status='draft', published_at=NULL, updated_at = now() WHERE id = $${values.length} RETURNING *`, values);
  if (!result.rowCount) return Response.json({ error: "Page not found." }, { status: 404 });
  await writeAudit(session.user.id,"page_updated","page",id,{fields:Object.keys(fields)});
  return Response.json({ page: result.rows[0] });
}
