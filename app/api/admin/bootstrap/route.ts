import { timingSafeEqual } from "node:crypto";
import { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

export const runtime = "nodejs";

function tokenMatches(candidate: string, expected: string) {
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const expected = process.env.ADMIN_BOOTSTRAP_TOKEN || "";
  const candidate = request.headers.get("x-admin-bootstrap-token") || "";
  if (!expected || expected.startsWith("REPLACE_") || !tokenMatches(candidate, expected)) {
    return Response.json({ error: "Bootstrap is not configured or the setup token is invalid." }, { status: 403 });
  }

  const count = await pool.query("SELECT count(*)::int AS total FROM \"user\" WHERE role = 'admin'");
  if (count.rows[0].total > 0) return Response.json({ error: "An administrator already exists. Ask an administrator to create your account." }, { status: 409 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body.email !== "string" || typeof body.password !== "string" || typeof body.name !== "string") {
    return Response.json({ error: "Name, email and password are required." }, { status: 400 });
  }
  if (body.password.length < 12 || body.password.length > 128) return Response.json({ error: "Use a password between 12 and 128 characters." }, { status: 400 });

  try {
    const result = await auth.api.signUpEmail({ body: { name: body.name.trim().slice(0,120), email: body.email.trim().toLowerCase(), password: body.password } });
    const userId = result.user?.id;
    if (!userId) return Response.json({ error: "Administrator account could not be created." }, { status: 400 });
    await pool.query('UPDATE "user" SET role = \'admin\', "isActive" = true WHERE id = $1', [userId]);
    await pool.query("INSERT INTO cms_audit_logs (actor_user_id, action, entity_type, entity_id, details) VALUES ($1,'bootstrap_admin_created','user',$1,'{}'::jsonb)", [userId]);
    return Response.json({ success: true, message: "Administrator created. Sign in using your new credentials." }, { status: 201 });
  } catch {
    return Response.json({ error: "Account creation failed. Check the email address and try again." }, { status: 400 });
  }
}
