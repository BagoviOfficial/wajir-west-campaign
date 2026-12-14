import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";
import { projectInput } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET() {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const result = await pool.query("SELECT * FROM cms_projects ORDER BY updated_at DESC LIMIT 300");
  return Response.json({ projects: result.rows });
}

export async function POST(request: NextRequest) {
  const session = await requireRole(["admin","editor"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const parsed = projectInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message || "Invalid project data." }, { status: 400 });
  const p = parsed.data;
  const slug = p.title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,90) + "-" + crypto.randomUUID().slice(0,8);
  const result = await pool.query(
    `INSERT INTO cms_projects (title,slug,category,ward,location,description,funding_source,implementing_agency,budget_kes,budget_note,start_date,completion_date,status,evidence_url,evidence_label,verification_note,created_by,updated_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$17) RETURNING *`,
    [p.title,slug,p.category,p.ward,p.location,p.description,p.funding_source,p.implementing_agency,p.budget_kes ?? null,p.budget_note,p.start_date || null,p.completion_date || null,p.status,p.evidence_url,p.evidence_label,p.verification_note,session.user.id]
  );
  await writeAudit(session.user.id,"project_created","project",result.rows[0].id,{title:p.title});
  return Response.json({ project: result.rows[0] }, { status: 201 });
}
