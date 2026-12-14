"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero"><div className="container"><div className="section-kicker kicker-light">PUBLIC FEEDBACK</div><h1>Corrections & enquiries</h1><p>Use this demonstration form to preview the feedback experience. It does not transmit or store submissions.</p></div></section>
      <section className="section-pad bg-paper"><div className="container"><div className="row justify-content-center"><div className="col-lg-8"><div className="content-panel">
        <h2>Submit a factual correction</h2><p className="text-secondary">Please refer to a specific published item and provide a public source where possible. Do not include sensitive personal information.</p>
        {sent ? <div className="notice-box"><i className="bi bi-check-circle-fill" /><span>Demo complete. No information was sent or stored. A production version requires a secure, monitored submission endpoint and a published privacy notice.</span></div> : <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="mb-3"><label className="form-label" htmlFor="subject">Subject</label><input className="form-control" id="subject" required maxLength={120} /></div>
          <div className="mb-3"><label className="form-label" htmlFor="reference">Page or record reference</label><input className="form-control" id="reference" maxLength={200} /></div>
          <div className="mb-3"><label className="form-label" htmlFor="message">Correction or enquiry</label><textarea className="form-control" id="message" rows={5} required maxLength={2000} /></div>
          <div className="form-check mb-4"><input className="form-check-input" type="checkbox" id="privacy" required /><label className="form-check-label small" htmlFor="privacy">I understand this is a non-transmitting demonstration form.</label></div>
          <button className="btn btn-dark rounded-pill px-4" type="submit">Preview submission <i className="bi bi-arrow-right ms-2" /></button>
        </form>}
      </div></div></div></div></section>
    </main>
  );
}
