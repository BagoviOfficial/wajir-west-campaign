import Link from "next/link";
import { pool } from "@/lib/db";

export default async function SiteFooter() {
  let footerNote = "A public-facing repository for documented records, development information and proposed programmes. Entries should be independently verifiable and properly attributed.";
  if (process.env.DATABASE_URL) {
    try {
      const result = await pool.query("SELECT value FROM cms_settings WHERE key = $1", ["footerNote"]);
      if (typeof result.rows[0]?.value === "string") footerNote = result.rows[0].value;
    } catch { /* Keep the public footer available if the database is temporarily unreachable. */ }
  }
  return (
    <footer className="site-footer">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="brand-mark"><i className="bi bi-compass-fill" /></span>
              <span className="brand-copy"><strong>WAJIR WEST</strong><small>PUBLIC INFORMATION PORTAL</small></span>
            </div>
            <p className="footer-muted mb-0">{footerNote}</p>
          </div>
          <div className="col-6 col-lg-2"><h6>Explore</h6><Link href="/projects">Project register</Link><Link href="/parliament">Parliamentary record</Link><Link href="/manifesto">Proposed programmes</Link></div>
          <div className="col-6 col-lg-2"><h6>Resources</h6><Link href="/media">Media library</Link><Link href="/contact">Feedback</Link><Link href="/admin/login">Staff sign in</Link></div>
          <div className="col-lg-3"><h6>Editorial standard</h6><p className="footer-muted small">Funding, implementing agencies, status and evidence must be stated separately. Corrections should be logged and reviewed.</p></div>
        </div>
        <div className="footer-bottom mt-5 pt-4 d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>© {new Date().getFullYear()} Wajir West Public Information Portal</span>
          <span>Built by <a href="https://bagovi.com/" target="_blank" rel="noreferrer">Bagovi Technologies</a></span>
        </div>
      </div>
    </footer>
  );
}
