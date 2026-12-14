import { NextRequest } from "next/server";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { auth } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";

export const runtime = "nodejs";

export async function GET() {
  const session = await requireRole(["admin"]);
  if (!session) return Response.json({ error: "Administrator permission required." }, { status: 403 });
  const result = await pool.query('SELECT id,name,email,role,"isActive" AS active,"createdAt" AS created_at FROM "user" ORDER BY "createdAt" DESC');
  return Response.json({ users: result.rows });
}

export async function POST(request: NextRequest) {
  const session = await requireRole(["admin"]);
  if (!session) return Response.json({ error: "Administrator permission required." }, { status: 403 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.email !== "string" || typeof body.name !== "string" || typeof body.password !== "string" || !["admin","editor","reviewer","publisher"].includes(body.role)) return Response.json({ error: "Invalid user details." }, { status: 400 });
  if (body.password.length < 12 || body.password.length > 128) return Response.json({ error: "Password must contain 12–128 characters." }, { status: 400 });
  try {
    const result = await auth.api.signUpEmail({ body: { name: body.name.slice(0,120), email: body.email.toLowerCase().trim(), password: body.password } });
    await pool.query('UPDATE "user" SET role=$1,"isActive"=true WHERE id=$2',[body.role,result.user.id]);
    await writeAudit(session.user.id,"admin_user_created","user",result.user.id,{role:body.role});
    return Response.json({ success: true, userId: result.user.id }, { status: 201 });
  } catch {
    return Response.json({ error: "Account creation failed. The email may already be registered." }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await requireRole(["admin"]);
  if (!session) return Response.json({ error: "Administrator permission required." }, { status: 403 });
  const body = await request.json().catch(() => null);
  if (!body || typeof body.id !== "string" || !["admin","editor","reviewer","publisher"].includes(body.role) || typeof body.active !== "boolean") return Response.json({ error: "Invalid user update." }, { status: 400 });
  if (body.id === session.user.id && (!body.active || body.role !== "admin")) return Response.json({ error: "You cannot remove your own administrator access." }, { status: 409 });
  await pool.query('UPDATE "user" SET role=$1,"isActive"=$2,"updatedAt"=now() WHERE id=$3',[body.role,body.active,body.id]);
  await pool.query('DELETE FROM "session" WHERE "userId"=$1',[body.id]);
  await writeAudit(session.user.id,"admin_user_updated","user",body.id,{role:body.role,active:body.active});
  return Response.json({ success: true });
}
