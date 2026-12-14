import { NextRequest } from "next/server";
import { put } from "@vercel/blob";
import { requireRole } from "@/lib/admin";
import { pool } from "@/lib/db";
import { writeAudit } from "@/lib/audit";

export const runtime = "nodejs";
const allowed = new Set(["image/jpeg","image/png","image/webp","image/avif","application/pdf","video/mp4"]);
const maxBytes = 25 * 1024 * 1024;

export async function GET() {
  const session = await requireRole(["admin","editor","reviewer","publisher"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const [media,documents] = await Promise.all([
    pool.query("SELECT id,title,alt_text,caption,content_type,size_bytes,created_at FROM cms_media ORDER BY created_at DESC LIMIT 100"),
    pool.query("SELECT id,title,description,document_type,content_type,size_bytes,is_public,created_at FROM cms_documents ORDER BY created_at DESC LIMIT 100")
  ]);
  return Response.json({ media: media.rows, documents: documents.rows });
}

export async function POST(request: NextRequest) {
  const session = await requireRole(["admin","editor"]);
  if (!session) return Response.json({ error: "Forbidden" }, { status: 403 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "Choose a file to upload." }, { status: 400 });
  if (!allowed.has(file.type) || file.size > maxBytes || file.size === 0) return Response.json({ error: "Supported files: JPG, PNG, WebP, AVIF, PDF and MP4. Maximum size is 25 MB." }, { status: 400 });
  const kind = form.get("kind") === "document" ? "document" : "media";
  const title = String(form.get("title") || file.name).trim().slice(0,180);
  const description = String(form.get("description") || "").trim().slice(0,1000);
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g,"-").slice(-100);
  const blob = await put(`wajir-west/${kind}/${crypto.randomUUID()}-${safeName}`,file,{access:"private",addRandomSuffix:true,contentType:file.type});
  let record;
  if (kind === "document") {
    const result = await pool.query(
      "INSERT INTO cms_documents (title,description,document_type,pathname,content_type,size_bytes,uploaded_by) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id,title,description,document_type,content_type,size_bytes,created_at",
      [title,description,String(form.get("document_type") || "supporting_evidence").slice(0,80),blob.pathname,file.type,file.size,session.user.id]
    );
    record = result.rows[0];
  } else {
    const result = await pool.query(
      "INSERT INTO cms_media (title,alt_text,caption,pathname,content_type,size_bytes,uploaded_by) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id,title,alt_text,caption,content_type,size_bytes,created_at",
      [title,String(form.get("alt_text") || "").slice(0,300),description,blob.pathname,file.type,file.size,session.user.id]
    );
    record = result.rows[0];
  }
  await writeAudit(session.user.id,"file_uploaded",kind,record.id,{contentType:file.type,size:file.size});
  return Response.json({ record }, { status: 201 });
}
