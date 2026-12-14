import { get } from "@vercel/blob";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  const result = await pool.query("SELECT pathname,content_type,title FROM cms_documents WHERE id=$1",[id]);
  if (!result.rowCount) return Response.json({ error: "Document not found." }, { status: 404 });
  const blob = await get(result.rows[0].pathname,{access:"private"});
  if (!blob || blob.statusCode !== 200 || !blob.stream) return Response.json({ error: "Document unavailable." }, { status: 404 });
  return new Response(blob.stream,{headers:{"Content-Type":result.rows[0].content_type,"Content-Disposition":`inline; filename*=UTF-8''${encodeURIComponent(result.rows[0].title)}`,"Cache-Control":"private, no-store"}});
}
