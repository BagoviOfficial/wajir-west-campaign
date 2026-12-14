"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminChrome({children}:{children:React.ReactNode}) {
  const pathname=usePathname();
  const showBar=pathname==="/admin" || pathname.startsWith("/admin/");
  return <div data-admin-shell className="admin-route-shell">
    {showBar && pathname!=="/admin/login" && pathname!=="/admin/setup" && <header className="admin-topbar">
      <div className="admin-topbar-inner">
        <Link href="/admin" className="admin-brand">
          <span className="admin-brand-mark"><i className="bi bi-shield-lock-fill"/></span>
          <span><strong>WAJIR WEST</strong><small>ADMINISTRATION</small></span>
        </Link>
        <div className="admin-topbar-meta"><span className="admin-live-dot"/><span>Secure workspace</span><span className="admin-topbar-divider"/>
          <Link href="/" target="_blank" className="admin-public-link"><i className="bi bi-box-arrow-up-right"/> View public portal</Link>
        </div>
      </div>
    </header>}
    {children}
  </div>;
}
