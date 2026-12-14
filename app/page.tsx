import Link from "next/link";
import { officialProfile } from "@/lib/data";
import { pool } from "@/lib/db";

const portrait = "https://parliament.go.ke/sites/default/files/2022-10/Farah%20Yussuf%20Mohamed_0.jpg";
const parliamentProfile = officialProfile.source;
const ngcdfPlan = "https://wajir-west.ngcdf.go.ke/wp-content/uploads/2024/10/WAJIR-WEST-.pdf";
const hansardSource = "https://www.parliament.go.ke/sites/default/files/2026-02/The%20Hansard%20-%20Wednesday%2C%2018%20February%202026%20%28P%29.pdf";

const portfolio = [
  { category: "Education", title: "Ademasajida Mixed Day Secondary School", detail: "Purchase of a 46-seater school bus", amount: "KES 10,000,000", status: "Listed as new", icon: "bi-bus-front", page: "1" },
  { category: "Education", title: "Kanjara Secondary School", detail: "Three classrooms and an administration block listed in the approved project proposal", amount: "KES 7,150,000", status: "Listed as new", icon: "bi-mortarboard", page: "1–2" },
  { category: "Education", title: "Hadado Technical and Vocational College", detail: "Co-financing contribution towards a workshop, lecture rooms and office space", amount: "KES 10,000,000", status: "Listed as new", icon: "bi-tools", page: "8" },
  { category: "Education support", title: "Secondary and tertiary bursaries", detail: "Bursary allocations listed for secondary schools and tertiary institutions", amount: "KES 54,000,000", status: "Listed as new", icon: "bi-mortarboard-fill", page: "13" }
];

const credentials = [
  { icon: "bi-mortarboard", title: "Public administration and sociology", text: "The Parliament profile records a Bachelor's degree in Public Administration and Sociology from the University of Nairobi (2007–2009)." },
  { icon: "bi-briefcase", title: "Management experience", text: "The same official profile records service as Managing Director at Baraki International HQ from 2013 to 2022." },
  { icon: "bi-diagram-3", title: "Development programme experience", text: "Previous roles include Project Manager at Wardi Relief & Development Initiative and WASH Project Coordinator at the District Pastoral Association." },
  { icon: "bi-droplet-half", title: "Regional priorities raised in Parliament", text: "The 18 February 2026 Hansard records his contribution on drought response, water infrastructure, climate resilience and oversight of public funds." }
];

export const revalidate = 60;

export default async function HomePage() {
  let cms: Record<string, unknown> = {};
  let publishedProjectCount = 0;
  if (process.env.DATABASE_URL) {
    try {
      const [settingRows, projectCountResult] = await Promise.all([
        pool.query("SELECT key, value FROM cms_settings WHERE key = ANY($1::text[])", [["heroTitle", "heroLead"]]),
        pool.query("SELECT count(*)::int AS total FROM cms_projects WHERE editorial_status = $1", ["published"])
      ]);
      cms = Object.fromEntries(settingRows.rows.map((row) => [row.key, row.value]));
      publishedProjectCount = projectCountResult.rows[0]?.total ?? 0;
    } catch { /* Keep the public landing page available while the database is unavailable. */ }
  }
  const heroTitle = typeof cms.heroTitle === "string" ? cms.heroTitle : "Leadership rooted in service. A future shaped by opportunity.";
  const heroLead = typeof cms.heroLead === "string" ? cms.heroLead : "Explore the public record, constituency development allocations and parliamentary work associated with Hon. Farah Yussuf Mohamed, Member of Parliament for Wajir West.";
  return (
    <main id="main-content">
      <section className="hero-section hero-refresh">
        <div className="hero-grid-overlay" />
        <div className="container position-relative">
          <div className="row align-items-center min-vh-hero g-5">
            <div className="col-lg-7">
              <div className="eyebrow"><span className="eyebrow-dot" /> WAJIR WEST · PUBLIC SERVICE · DEVELOPMENT</div>
              <p className="hero-overline">A constituency profile and public record</p>
              <h1 className="hero-title">{heroTitle}</h1>
              <p className="hero-lead">{heroLead}</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link href="/projects" className="btn btn-gold btn-lg rounded-pill px-4">Explore the portfolio <i className="bi bi-arrow-up-right ms-2" /></Link>
                <Link href="/parliament" className="btn btn-glass btn-lg rounded-pill px-4">Parliamentary record</Link>
              </div>
              <div className="hero-meta mt-5"><span><i className="bi bi-patch-check me-2" />Sources linked</span><span><i className="bi bi-journal-text me-2" />Records distinguished from proposals</span></div>
            </div>
            <div className="col-lg-5">
              <article className="profile-panel profile-panel-portrait">
                <div className="profile-topline"><span className="status-dot" /> MEMBER OF THE NATIONAL ASSEMBLY</div>
                <div className="portrait-frame"><img src={portrait} alt="Official Parliament of Kenya portrait of Hon. Farah Yussuf Mohamed" /></div>
                <div className="profile-label">WAJIR WEST CONSTITUENCY</div>
                <h2>{officialProfile.name}</h2>
                <p>Member of the National Assembly</p>
                <a href={parliamentProfile} target="_blank" rel="noreferrer" className="profile-link">Official Parliament profile <i className="bi bi-arrow-up-right" /></a>
                <div className="profile-foot"><i className="bi bi-info-circle me-2" />Portrait and profile reference: Parliament of Kenya.</div>
              </article>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="quick-facts-band">
        <div className="container">
          <div className="row g-3">
            <div className="col-6 col-lg-3"><div className="quick-fact"><span>Constituency</span><strong>Wajir West</strong></div></div>
            <div className="col-6 col-lg-3"><div className="quick-fact"><span>County</span><strong>Wajir</strong></div></div>
            <div className="col-6 col-lg-3"><div className="quick-fact"><span>Parliament</span><strong>13th Parliament</strong></div></div>
            <div className="col-6 col-lg-3"><div className="quick-fact"><span>Public portfolio</span><strong>{portfolio.length} record highlights</strong></div></div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper" id="portfolio">
        <div className="container">
          <div className="section-kicker">CONSTITUENCY DEVELOPMENT PORTFOLIO</div>
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-5">
            <div><h2 className="section-title">Projects and allocations on record.</h2><p className="section-subtitle mb-0">Selected entries from the official Wajir West NG-CDF approved project proposal for FY 2023/2024.</p></div>
            <a href={ngcdfPlan} target="_blank" rel="noreferrer" className="text-link">Read the source document <i className="bi bi-arrow-up-right" /></a>
          </div>
          <div className="row g-4">
            {portfolio.map((item) => (
              <div className="col-md-6 col-xl-3" key={item.title}>
                <article className="portfolio-card h-100">
                  <div className="portfolio-card-top"><span className="portfolio-icon"><i className={`bi ${item.icon}`} /></span><span className="portfolio-category">{item.category}</span></div>
                  <h3>{item.title}</h3><p>{item.detail}</p>
                  <div className="portfolio-amount">{item.amount}</div>
                  <div className="portfolio-meta"><span className="portfolio-status">{item.status}</span><small>FY 2023/24 · PDF p. {item.page}</small></div>
                  <a href={ngcdfPlan} target="_blank" rel="noreferrer" className="portfolio-source">View allocation record <i className="bi bi-arrow-up-right" /></a>
                </article>
              </div>
            ))}
          </div>
          <div className="notice-box mt-4"><i className="bi bi-info-circle" /><span><strong>Important:</strong> These are approved proposal/allocation entries, not proof of completed works, actual expenditure or personal delivery by the MP. Completion and expenditure claims require separate implementation and audit evidence.</span></div>
          <div className="text-center mt-4"><Link href="/projects" className="btn btn-dark rounded-pill px-4">View full project register <i className="bi bi-arrow-right ms-2" /></Link></div>
        </div>
      </section>

      <section className="section-pad leadership-section">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <div className="section-kicker">LEADERSHIP PROFILE</div>
              <h2 className="section-title">Experience, service and public priorities.</h2>
              <p className="section-subtitle">A fact-based overview of the qualifications and professional experience recorded in official sources, alongside issues raised in Parliament.</p>
              <a href={parliamentProfile} target="_blank" rel="noreferrer" className="btn btn-outline-dark rounded-pill px-4 mt-3">Verify profile details <i className="bi bi-arrow-up-right ms-2" /></a>
            </div>
            <div className="col-lg-7">
              <div className="credential-list">
                {credentials.map((item, index) => (
                  <article className="credential-item" key={item.title}>
                    <div className="credential-index">0{index + 1}</div><div className="credential-icon"><i className={`bi ${item.icon}`} /></div>
                    <div><h3>{item.title}</h3><p>{item.text}</p></div>
                  </article>
                ))}
              </div>
              <div className="credential-sources"><span>Sources:</span> <a href={parliamentProfile} target="_blank" rel="noreferrer">Parliament profile</a> · <a href={hansardSource} target="_blank" rel="noreferrer">National Assembly Hansard, 18 February 2026</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad dark-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6"><div className="section-kicker kicker-light">PUBLIC ACCOUNTABILITY</div><h2 className="section-title text-white">A record open to scrutiny.</h2><p className="text-white-50 lead-sm">Public allocations, parliamentary interventions, implementation updates and proposed programmes should be accessible in one place. This portal separates official records from claims and proposals, and provides source links so residents can check the underlying information.</p><Link href="/projects" className="btn btn-gold rounded-pill px-4 mt-3">Review the records <i className="bi bi-arrow-up-right ms-2" /></Link></div>
            <div className="col-lg-6"><div className="record-stack"><div className="record-row"><span className="record-icon"><i className="bi bi-file-earmark-check" /></span><div><strong>Official documents</strong><small>Budgets, allocations and public reports</small></div><span className="record-tag">SOURCE</span></div><div className="record-row"><span className="record-icon"><i className="bi bi-activity" /></span><div><strong>Implementation status</strong><small>Completion verified separately from allocation</small></div><span className="record-tag">STATUS</span></div><div className="record-row"><span className="record-icon"><i className="bi bi-chat-square-text" /></span><div><strong>Parliamentary record</strong><small>Hansard, statements and official proceedings</small></div><span className="record-tag">HANSARD</span></div><div className="record-note"><i className="bi bi-check2-circle me-2" />Corrections and new evidence can be submitted for editorial review.</div></div></div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8"><div className="section-kicker">LIVE PORTAL REGISTER</div><h2 className="section-title mb-2">The public register continues to grow.</h2><p className="section-subtitle mb-0">There are currently {publishedProjectCount} CMS project records published through the portal. The highlights above are drawn from the linked official allocation document.</p></div>
            <div className="col-lg-4 text-lg-end"><Link href="/projects" className="btn btn-dark rounded-pill px-4">Browse all records <i className="bi bi-arrow-right ms-2" /></Link></div>
          </div>
        </div>
      </section>
    </main>
  );
}
