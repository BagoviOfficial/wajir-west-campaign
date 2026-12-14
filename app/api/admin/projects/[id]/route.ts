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
  if (!parsed.success || Object.keys(parsed.data || {}).length === 0) return Response.json({ error: "Invalid project update." }, { status: 400 });
  const fields = parsed.data;
  const allowed = Object.keys(fields) as (keyof typeof fields)[];
  const values: unknown[] = [];
  const sets = allowed.map((key) => { values.push(fields[key]); return `${({budget_kes:"budget_kes",funding_source:"funding_source",implementing_agency:"implementing_agency",evidence_url:"evidence_url",evidence_label:"evidence_label",verification_note:"verification_note",completion_date:"completion_date",start_date:"start_date",budget_note:"budget_note",description:"description",category:"category",location:"location",ward:"ward",title:"title",status:"status"} as Record<string,string>)[key]}` + ` = $${values.length}`; });
  values.push(id);
  const result = await pool.query(`UPDATE cms_projects SET ${sets.join(", ")}, updated_by = $ ${values.length}, updated_at = now() WHERE id = $${values.length} RETURNING *`.replace(/\$ (\d+)/g,"$$$1"), values);
  if (!result.rowCount) return Response.json({ error: "Project not found." }, { status: 404 });
  await writeAudit(session.user.id,"project_updated","project",id,{fields:allowed});
  return Response.json({ project: result.rows[0] });
}
