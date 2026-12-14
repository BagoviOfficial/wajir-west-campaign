import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
export const runtime="nodejs";
export async function GET(){
 const session=await requireRole(["admin"]);
 if(!session)return Response.json({error:"Administrator permission required."},{status:403});
 const result=await pool.query(`SELECT a.id,a.action,a.entity_type,a.entity_id,a.details,a.created_at,u.name AS actor_name FROM cms_audit_logs a LEFT JOIN "user" u ON u.id=a.actor_user_id ORDER BY a.created_at DESC LIMIT 200`);
 return Response.json({events:result.rows});
}