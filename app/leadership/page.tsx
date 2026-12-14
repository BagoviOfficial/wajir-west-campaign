import Link from "next/link";

const portrait = "https://parliament.go.ke/sites/default/files/2022-10/Farah%20Yussuf%20Mohamed_0.jpg";
const parliament = "https://www.parliament.go.ke/the-national-assembly/hon-farah-yussuf-mohamed";
const ngcdf = "https://wajir-west.ngcdf.go.ke/wp-content/uploads/2024/10/WAJIR-WEST-.pdf";
const hansard = "https://www.parliament.go.ke/sites/default/files/2026-02/The%20Hansard%20-%20Wednesday%2C%2018%20February%202026%20%28P%29.pdf";

const experience = [
  { period: "2013–2022", role: "Managing Director", organisation: "Baraki International HQ", detail: "Employment history recorded by the Parliament of Kenya." },
  { period: "2012–2013", role: "Project Manager", organisation: "Wardi Relief & Development Initiative", detail: "Development programme experience recorded in the official profile." },
  { period: "2011", role: "WASH Project Coordinator", organisation: "District Pastoral Association", detail: "Water, sanitation and hygiene programme experience." },
  { period: "2010", role: "Deputy Registration Officer", organisation: "Interim Independent Electoral Commission", detail: "Electoral administration experience." },
  { period: "2007–2009", role: "Project Officer", organisation: "Nomadic Development Organisation", detail: "Project role listed in the parliamentary biography." },
  { period: "2006–2008", role: "Field Officer", organisation: "United Nations High Commissioner for Refugees", detail: "Field experience listed in the parliamentary biography." }
];

const allocations = [
  { name: "Ademasajida Mixed Day Secondary School", detail: "46-seater school bus", amount: "KES 10,000,000", pages: "Page 1" },
  { name: "Kanjara Secondary School", detail: "Three classrooms and an administration block", amount: "KES 7,150,000", pages: "Pages 1–2" },
  { name: "Hadado Technical and Vocational College", detail: "Co-financing towards workshop, lecture rooms and office space", amount: "KES 10,000,000", pages: "Page 8" },
  { name: "Secondary and tertiary bursaries", detail: "Bursary allocations listed for secondary and tertiary learners", amount: "KES 54,000,000", pages: "Page 13" }
];

export const metadata = {
  title: "Leadership & Public Record",
  description: "A source-linked public profile, professional history, parliamentary record and constituency development portfolio for Wajir West."
};

export default function LeadershipPage() {
  return (
    <main id="main-content" className="leadership-page">
      <section className="leadership-hero">
        <div className="leadership-hero-pattern" />
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="leadership-eyebrow"><span /> WAJIR WEST · PUBLIC RECORD · 2027 INFORMATION</div>
              <p className="leadership-overline">A constituency leadership profile</p>
              <h1>Leadership is measured in the <em>public record.</em></h1>
              <p className="leadership-intro">An independent, source-linked overview of Hon. Farah Yussuf Mohamed’s published biography, parliamentary contributions and selected constituency development allocations.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a className="btn btn-leadership-gold btn-lg rounded-pill px-4" href="#public-record">Explore the public record <i className="bi bi-arrow-down-right ms-2" /></a>
                <a className="btn btn-outline-light btn-lg rounded-pill px-4" href={parliament} target="_blank" rel="noreferrer">Official Parliament profile <i className="bi bi-box-arrow-up-right ms-2" /></a>
              </div>
              <div className="leadership-hero-note"><i className="bi bi-shield-check me-2" />Facts are attributed to their sources; proposals and allocations are not presented as completed projects.</div>
            </div>
            <div className="col-lg-5">
              <article className="leadership-person-card">
                <div className="leadership-photo"><img src={portrait} alt="Official Parliament of Kenya portrait of Hon. Farah Yussuf Mohamed" /></div>
                <div className="leadership-person-meta">MEMBER OF THE NATIONAL ASSEMBLY · WAJIR WEST</div>
                <h2>Hon. Farah Yussuf Mohamed</h2>
                <p>13th Parliament · Wajir County</p>
                <a href={parliament} target="_blank" rel="noreferrer">View parliamentary biography <i className="bi bi-arrow-up-right" /></a>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="leadership-statbar">
        <div className="container"><div className="row g-0">
          <div className="col-6 col-lg-3"><div className="leadership-stat"><strong>2007–2009</strong><span>University of Nairobi degree period</span></div></div>
          <div className="col-6 col-lg-3"><div className="leadership-stat"><strong>2013–2022</strong><span>Managing Director role listed</span></div></div>
          <div className="col-6 col-lg-3"><div className="leadership-stat"><strong>18 Feb 2026</strong><span>Hansard contribution on drought</span></div></div>
          <div className="col-6 col-lg-3"><div className="leadership-stat"><strong>FY 2023/24</strong><span>NG-CDF proposal document reviewed</span></div></div>
        </div></div>
      </section>

      <section className="section-pad bg-paper" id="public-record">
        <div className="container">
          <div className="section-kicker">01 / PROFESSIONAL BACKGROUND</div>
          <div className="row g-5">
            <div className="col-lg-5"><h2 className="section-title">Education and experience on record.</h2><p className="section-subtitle">The following details are transcribed in summary from the official parliamentary profile. They describe recorded qualifications and previous roles, not an independent assessment of performance.</p><a className="leadership-inline-link" href={parliament} target="_blank" rel="noreferrer">Verify against Parliament’s profile <i className="bi bi-arrow-up-right" /></a></div>
            <div className="col-lg-7">
              <div className="leadership-education-card"><span className="leadership-card-kicker">EDUCATION</span><h3>University of Nairobi</h3><p><strong>Bachelor’s Degree in Public Administration and Sociology</strong> · 2007–2009</p><p className="mb-0">The profile also lists an MBA as ongoing from 2011; the current completion status is not specified on the page.</p></div>
              <div className="leadership-timeline">
                {experience.map((item) => <article className="leadership-timeline-item" key={item.period + item.organisation}><div className="leadership-timeline-period">{item.period}</div><div><h3>{item.role}</h3><strong>{item.organisation}</strong><p>{item.detail}</p></div></article>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad leadership-dark" id="parliamentary-record">
        <div className="container">
          <div className="row align-items-end g-4 mb-5"><div className="col-lg-8"><div className="section-kicker text-warning">02 / PARLIAMENTARY RECORD</div><h2 className="section-title text-white">Issues raised in the National Assembly.</h2><p className="leadership-dark-intro">The 18 February 2026 Hansard records a contribution by the Wajir West MP during debate on drought in Northern Kenya.</p></div><div className="col-lg-4 text-lg-end"><a className="btn btn-outline-light rounded-pill px-4" href={hansard} target="_blank" rel="noreferrer">Read the Hansard <i className="bi bi-file-earmark-pdf ms-2" /></a></div></div>
          <div className="row g-3">
            <div className="col-md-6 col-xl-3"><article className="leadership-issue-card"><i className="bi bi-droplet" /><h3>Water infrastructure</h3><p>Water storage, dams, pumps, borehole rehabilitation and water harvesting were among the measures discussed.</p></article></div>
            <div className="col-md-6 col-xl-3"><article className="leadership-issue-card"><i className="bi bi-cloud-sun" /><h3>Drought resilience</h3><p>The contribution addressed early warning, emergency response and longer-term climate resilience.</p></article></div>
            <div className="col-md-6 col-xl-3"><article className="leadership-issue-card"><i className="bi bi-tree" /><h3>Pastoral livelihoods</h3><p>Livestock support, food security and the effects of drought on pastoral communities were raised.</p></article></div>
            <div className="col-md-6 col-xl-3"><article className="leadership-issue-card"><i className="bi bi-clipboard2-check" /><h3>Public oversight</h3><p>The speech called for oversight of drought-response funds and attention to whether assistance reaches intended beneficiaries.</p></article></div>
          </div>
          <p className="leadership-source-note">Source: National Assembly Hansard, Wednesday 18 February 2026, “Drought Situation in Northern Kenya”. This section summarises a recorded parliamentary contribution; it does not independently verify implementation or outcomes.</p>
        </div>
      </section>

      <section className="section-pad bg-paper" id="portfolio">
        <div className="container">
          <div className="section-kicker">03 / CONSTITUENCY PORTFOLIO</div>
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-5"><div><h2 className="section-title">Selected allocations in the public document.</h2><p className="section-subtitle mb-0">Entries below are drawn from the Wajir West NG-CDF approved project proposal for FY 2023/2024.</p></div><a className="leadership-inline-link" href={ngcdf} target="_blank" rel="noreferrer">Open original PDF <i className="bi bi-arrow-up-right" /></a></div>
          <div className="row g-4">{allocations.map((item, index) => <div className="col-md-6" key={item.name}><article className="leadership-allocation-card"><div className="leadership-allocation-top"><span>RECORD {String(index + 1).padStart(2, "0")}</span><span>{item.pages}</span></div><h3>{item.name}</h3><p>{item.detail}</p><div className="leadership-allocation-bottom"><strong>{item.amount}</strong><span>Listed as new in proposal</span></div></article></div>)}</div>
          <div className="notice-box mt-4"><i className="bi bi-exclamation-circle" /><span><strong>Read this carefully:</strong> An approved proposal or allocation is not evidence that a project was completed, that the stated amount was spent, or that a particular individual personally delivered the work. Completion, expenditure and impact require separate records such as procurement documents, inspection reports, audit findings and community verification.</span></div>
        </div>
      </section>

      <section className="section-pad leadership-assessment">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5"><div className="section-kicker">04 / PUBLIC ASSESSMENT</div><h2 className="section-title">Questions worth asking of any elected representative.</h2><p className="section-subtitle">A useful public profile should help residents examine evidence, ask informed questions and compare commitments with independently verifiable outcomes.</p></div>
            <div className="col-lg-7"><div className="leadership-question-list">
              <article><span>01</span><div><h3>Delivery and completion</h3><p>Which announced projects have been completed, inspected and put into use? Where are the completion certificates?</p></div></article>
              <article><span>02</span><div><h3>Financial accountability</h3><p>Do allocations reconcile with procurement records, expenditure reports and audit findings?</p></div></article>
              <article><span>03</span><div><h3>Constituency-wide inclusion</h3><p>How are priorities identified across wards and communities, and how are residents involved?</p></div></article>
              <article><span>04</span><div><h3>Parliamentary representation</h3><p>What motions, questions, committee work and oversight actions are recorded, and what followed?</p></div></article>
              <article><span>05</span><div><h3>Future commitments</h3><p>Are proposed programmes costed, time-bound, within the relevant mandate and accompanied by measurable indicators?</p></div></article>
            </div></div>
          </div>
        </div>
      </section>

      <section className="section-pad leadership-cta">
        <div className="container"><div className="leadership-cta-panel"><div><div className="section-kicker text-warning">OPEN INFORMATION · PUBLIC PARTICIPATION</div><h2>Keep the public record open.</h2><p>Residents can review the underlying documents, browse the wider project register and submit corrections or supporting evidence for editorial review.</p></div><div className="d-flex flex-wrap gap-2"><Link href="/projects" className="btn btn-light rounded-pill px-4">Project register</Link><Link href="/contact" className="btn btn-outline-light rounded-pill px-4">Submit information</Link></div></div></div>
      </section>
      <section className="py-4 bg-white"><div className="container"><p className="leadership-disclaimer mb-0">This is a public-information page, not an official publication of Parliament or NG-CDF. It does not make a voting recommendation. Information is presented with source links so readers can form their own conclusions. Last reviewed: 14 December 2026.</p></div></section>
    </main>
  );
}
