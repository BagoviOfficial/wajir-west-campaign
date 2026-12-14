import { pool } from "@/lib/db";

export async function writeAudit(actorId: string, action: string, entityType: string, entityId: string | null, details: Record<string, unknown> = {}) {
  await pool.query(
    "INSERT INTO cms_audit_logs (actor_user_id, action, entity_type, entity_id, details) VALUES ($1,$2,$3,$4,$5::jsonb)",
    [actorId, action, entityType, entityId, JSON.stringify(details)]
  );
}
