import { notFound } from "next/navigation";
import { pool } from "@/lib/db";

export const revalidate = 60;

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await pool.query("SELECT title,excerpt,body,published_at FROM cms_pages WHERE slug=$1 AND status='published' LIMIT 1",[slug]);
  if (!result.rowCount) notFound();
  const page = result.rows[0];
  return <main id="main-content" className="inner-page"><section className="page-hero"><div className="container"><div className="section-kicker kicker-light">PUBLIC INFORMATION</div><h1>{page.title}</h1><p>{page.excerpt}</p></div></section><section className="section-pad bg-paper"><div className="container"><article className="content-panel cms-public-body">{page.body.split(/\n{2,}/).map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}</article><p className="small text-secondary mt-3">Published {new Date(page.published_at).toLocaleDateString("en-GB")}</p></div></section></main>;
}
