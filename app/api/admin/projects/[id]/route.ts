import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { projectInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await requireRole(["admin","editor"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  const parsed = projectInput.partial().safeParse(await request.json().catch(() => null));
  if (!parsed.success || !Object.keys(parsed.data || {}).length) return Response.json({ error: "Invalid project update." }, { status: 400 });
  const fields = parsed.data;
  const allowed = ["title","category","ward","location","description","funding_source","implementing_agency","budget_kes","budget_note","start_date","completion_date","status","evidence_url","evidence_label","verification_note"] as const;
  const values: unknown[] = [];
  const sets = allowed.filter((key) => fields[key] !== undefined).map((key) => { values.push(fields[key]); return `${key} = $${values.length}`; });
  values.push(session.user.id); sets.push(`updated_by = $${values.length}`);
  values.push(id);
  const result = await pool.query(`UPDATE cms_projects SET ${sets.join(", ")}, editorial_status='draft', published_at=NULL, is_verified=false, updated_at=now() WHERE id=$${values.length} RETURNING *`,values);
  if (!result.rowCount) return Response.json({ error: "Project not found." }, { status: 404 });
  await writeAudit(session.user.id,"project_updated","project",id,{fields:Object.keys(fields)});
  return Response.json({ project: result.rows[0] });
}
