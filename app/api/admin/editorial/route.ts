import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";

export const runtime = "nodejs";

export async function GET() {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const result = await pool.query(
    `SELECT DISTINCT ON (s.entity_type,s.entity_id) s.*, u.name AS submitter_name FROM cms_editorial_submissions s LEFT JOIN "user" u ON u.id=s.submitted_by WHERE s.status IN ('pending','approved') AND ((s.entity_type='page' AND EXISTS (SELECT 1 FROM cms_pages p WHERE p.id=s.entity_id AND p.status IN ('in_review','approved'))) OR (s.entity_type='project' AND EXISTS (SELECT 1 FROM cms_projects p WHERE p.id=s.entity_id AND p.editorial_status IN ('in_review','approved')))) ORDER BY s.entity_type,s.entity_id,s.created_at DESC LIMIT 200`
  );
  return Response.json({ submissions: result.rows });
}

export async function POST(request: NextRequest) {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json().catch(() => null);
  const { entityType, entityId, action, comment = "" } = body || {};
  if (!["page","project"].includes(entityType) || typeof entityId !== "string" || !["submit","approve","reject","request_changes","publish"].includes(action)) {
    return Response.json({ error: "Invalid editorial action." }, { status: 400 });
  }
  const role = session.user.role || "editor";
  if (action === "submit" && !["admin","editor"].includes(role)) return Response.json({ error: "Editors only." }, { status: 403 });
  if (["approve","reject","request_changes"].includes(action) && !["admin","reviewer"].includes(role)) return Response.json({ error: "Reviewer permission required." }, { status: 403 });
  if (action === "publish" && !["admin","publisher"].includes(role)) return Response.json({ error: "Publisher permission required." }, { status: 403 });

  const table = entityType === "page" ? "cms_pages" : "cms_projects";
  const statusColumn = entityType === "page" ? "status" : "editorial_status";
  const state = action === "submit" ? "in_review" : action === "approve" ? "approved" : action === "reject" ? "rejected" : action === "request_changes" ? "draft" : "published";
  const current = await pool.query(`SELECT id, ${statusColumn} AS status FROM ${table} WHERE id=$1`,[entityId]);
  if (!current.rowCount) return Response.json({ error: "Content item not found." }, { status: 404 });
  if (action === "publish" && current.rows[0].status !== "approved") return Response.json({ error: "Only approved content can be published." }, { status: 409 });
  if (action === "submit" && !["draft","rejected"].includes(current.rows[0].status)) return Response.json({ error: "Only draft or rejected content can be submitted." }, { status: 409 });
  if (action === "publish" && entityType === "project") {
    const evidence = await pool.query("SELECT evidence_url,funding_source,implementing_agency,verification_note FROM cms_projects WHERE id=$1",[entityId]);
    const p = evidence.rows[0];
    if (!p?.evidence_url || !p?.funding_source || !p?.implementing_agency || !p?.verification_note) return Response.json({ error: "Before publication, add an HTTPS evidence link, funding source, implementing agency and verification note." }, { status: 409 });
  }
  if (action === "approve" && current.rows[0].status !== "in_review") return Response.json({ error: "Only submitted content can be approved." }, { status: 409 });
  const reviewer = ["approve","reject","request_changes","publish"].includes(action);
  await pool.query(`UPDATE ${table} SET ${statusColumn}=$1, updated_at=now(), ${action === "publish" ? "published_at=now()," : ""} updated_by=$2 WHERE id=$3`,[state,session.user.id,entityId]);
  await pool.query(
    "INSERT INTO cms_editorial_submissions (entity_type,entity_id,action,status,comment,submitted_by,reviewed_by,reviewed_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
    [entityType,entityId,action,action==="submit"?"pending":action==="approve"?"approved":action==="reject"?"rejected":action==="request_changes"?"changes_requested":"approved",String(comment).slice(0,1500),session.user.id,reviewer?session.user.id:null,reviewer?new Date():null]
  );
  await writeAudit(session.user.id,`editorial_${action}`,entityType,entityId,{comment});
  return Response.json({ success: true, status: state });
}
