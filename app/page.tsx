import Link from "next/link";
import { officialProfile } from "@/lib/data";
import { pool } from "@/lib/db";

const pillars = [
  { icon: "bi-building", title: "Infrastructure", text: "Roads, public facilities, drainage and community infrastructure records." },
  { icon: "bi-mortarboard", title: "Education", text: "School facilities, education initiatives and privacy-safe bursary reporting." },
  { icon: "bi-droplet", title: "Water & resilience", text: "Boreholes, water systems and drought-resilience initiatives." },
  { icon: "bi-heart-pulse", title: "Healthcare", text: "Health facilities, equipment and documented service improvements." },
  { icon: "bi-people", title: "Social development", text: "Skills, livelihoods and community development programmes." },
  { icon: "bi-bank", title: "Parliament", text: "Official parliamentary questions, motions and oversight records." }
];

export const revalidate = 60;

export default async function HomePage() {
  let cms: Record<string, unknown> = {};
  let publishedProjectCount = 0;
  if (process.env.DATABASE_URL) {
    try {
      const [settingRows, projectCountResult] = await Promise.all([pool.query("SELECT key, value FROM cms_settings WHERE key = ANY($1::text[])", [["heroTitle", "heroLead"]]), pool.query("SELECT count(*)::int AS total FROM cms_projects WHERE editorial_status = $1", ["published"])]);
      cms = Object.fromEntries(settingRows.rows.map((row) => [row.key, row.value]));
      publishedProjectCount = projectCountResult.rows[0]?.total ?? 0;
    } catch { /* Keep the public landing page available while the database is unavailable. */ }
  }
  const heroTitle = typeof cms.heroTitle === "string" ? cms.heroTitle : "A clearer view of Wajir West.";
  const heroLead = typeof cms.heroLead === "string" ? cms.heroLead : "A central public information portal for constituency development records, parliamentary activity and proposed programmes — with sources, dates and status clearly identified.";
  return (
    <main id="main-content">
      <section className="hero-section">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="container position-relative">
          <div className="row align-items-center min-vh-hero g-5">
            <div className="col-lg-7">
              <div className="eyebrow"><span className="eyebrow-dot" /> PUBLIC RECORDS · DEVELOPMENT · ACCOUNTABILITY</div>
              <h1 className="hero-title">{heroTitle}</h1>
              <p className="hero-lead">{heroLead}</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link href="/projects" className="btn btn-gold btn-lg rounded-pill px-4">Explore project register <i className="bi bi-arrow-up-right ms-2" /></Link>
                <Link href="/parliament" className="btn btn-glass btn-lg rounded-pill px-4">Parliamentary record</Link>
              </div>
              <div className="hero-meta mt-5"><span><i className="bi bi-shield-check me-2" />Evidence-led information</span><span><i className="bi bi-phone me-2" />Designed for mobile access</span></div>
            </div>
            <div className="col-lg-5">
              <div className="profile-panel">
                <div className="profile-topline"><span className="status-dot" /> OFFICIAL PARLIAMENTARY REFERENCE</div>
                <div className="profile-avatar"><i className="bi bi-person-badge" /></div>
                <div className="profile-label">MEMBER OF THE NATIONAL ASSEMBLY</div>
                <h2>{officialProfile.name}</h2>
                <p>{officialProfile.constituency} Constituency</p>
                <a href={officialProfile.source} target="_blank" rel="noreferrer" className="profile-link">View official Parliament profile <i className="bi bi-arrow-up-right" /></a>
                <div className="profile-foot"><i className="bi bi-info-circle me-2" />Profile details are linked to the Parliament of Kenya source.</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="section-pad bg-paper">
        <div className="container">
          <div className="section-kicker">THE INFORMATION HUB</div>
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-5">
            <div><h2 className="section-title">One place. Clear records.</h2><p className="section-subtitle mb-0">Browse information by subject, source and publication status.</p></div>
            <Link href="/projects" className="text-link">Open project register <i className="bi bi-arrow-right" /></Link>
          </div>
          <div className="row g-3">
            {pillars.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={item.title}>
                <div className="pillar-card h-100"><div className="pillar-number">0{index + 1}</div><div className="pillar-icon"><i className={`bi ${item.icon}`} /></div><h3>{item.title}</h3><p>{item.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad dark-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6"><div className="section-kicker kicker-light">TRANSPARENCY BY DESIGN</div><h2 className="section-title text-white">Evidence before assertion.</h2><p className="text-white-50 lead-sm">Every published project should identify its funding source, implementing institution, location, timeline, current status and supporting evidence. Public records and future proposals are never presented as the same thing.</p><Link href="/projects" className="btn btn-gold rounded-pill px-4 mt-3">View record standards <i className="bi bi-arrow-up-right ms-2" /></Link></div>
            <div className="col-lg-6"><div className="record-stack"><div className="record-row"><span className="record-icon"><i className="bi bi-file-earmark-check" /></span><div><strong>Documented performance</strong><small>Published only with supporting records</small></div><span className="record-tag">RECORD</span></div><div className="record-row"><span className="record-icon"><i className="bi bi-activity" /></span><div><strong>Current implementation</strong><small>Progress and outstanding work clearly labelled</small></div><span className="record-tag">STATUS</span></div><div className="record-row"><span className="record-icon"><i className="bi bi-lightbulb" /></span><div><strong>Future proposals</strong><small>Objectives and plans labelled as proposals</small></div><span className="record-tag">PROPOSAL</span></div><div className="record-note"><i className="bi bi-check2-circle me-2" />No project or expenditure figures are published until verified.</div></div></div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8"><div className="section-kicker">PORTFOLIO STATUS</div><h2 className="section-title mb-2">A public register that grows with the evidence.</h2><p className="section-subtitle mb-0">The register currently contains {publishedProjectCount} published project records. Entries will appear when their source material has been reviewed.</p></div>
            <div className="col-lg-4 text-lg-end"><Link href="/projects" className="btn btn-dark rounded-pill px-4">Browse all projects <i className="bi bi-arrow-right ms-2" /></Link></div>
          </div>
          <div className="empty-state mt-4"><i className="bi bi-folder2-open" /><h3>No verified project records published yet</h3><p>Project data will be added after checking official reports, funding documents and implementing-agency records.</p></div>
        </div>
      </section>
    </main>
  );
}
