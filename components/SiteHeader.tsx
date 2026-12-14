"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview" },
  { href: "/leadership", label: "Leadership & record" },
  { href: "/projects", label: "Projects" },
  { href: "/parliament", label: "Parliament" },
  { href: "/manifesto", label: "Proposals" },
  { href: "/media", label: "Media" }
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
            <span className="brand-mark"><i className="bi bi-compass-fill" /></span>
            <span className="brand-copy"><strong>WAJIR WEST</strong><small>PUBLIC INFORMATION PORTAL</small></span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              {links.map((link) => (
                <li className="nav-item" key={link.href}>
                  <Link className={`nav-link ${pathname === link.href ? "active" : ""}`} aria-current={pathname === link.href ? "page" : undefined} href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li className="nav-item ms-lg-2"><Link className="btn btn-outline-light btn-sm rounded-pill px-3" href="/contact">Contact & feedback <i className="bi bi-arrow-up-right ms-1" /></Link></li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
