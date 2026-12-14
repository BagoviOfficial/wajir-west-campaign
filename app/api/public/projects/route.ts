import { pool } from "@/lib/db";

export const revalidate = 60;

export async function GET() {
  if (!process.env.DATABASE_URL) return Response.json({ projects: [] });
  try {
    const result = await pool.query(
      "SELECT id,title,category,ward,location,description,funding_source,implementing_agency,budget_kes,budget_note,status,evidence_url,evidence_label,is_verified FROM cms_projects WHERE editorial_status='published' ORDER BY published_at DESC NULLS LAST LIMIT 200"
    );
    return Response.json({ projects: result.rows }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch {
    return Response.json({ projects: [] }, { status: 200 });
  }
}
