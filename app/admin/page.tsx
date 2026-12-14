import { requireAdminPage } from "@/lib/admin";
import AdminWorkspace from "@/components/AdminWorkspace";
export const dynamic="force-dynamic";
export const metadata={title:"CMS administration"};
export default async function AdminPage(){
 const session=await requireAdminPage();
 return <main className="admin-shell"><div className="container-fluid px-3 px-lg-5 py-4"><div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4"><div><div className="section-kicker">WAJIR WEST · CONTENT MANAGEMENT</div><h1 className="h2 fw-bold mb-1">Administration workspace</h1><p className="text-secondary mb-0">Signed in as {session.user.name} · {session.user.role||"editor"}</p></div><form action="/api/admin/signout" method="post"><button className="btn btn-outline-dark rounded-pill px-4" type="submit">Sign out</button></form></div><AdminWorkspace role={session.user.role||"editor"} currentUserId={session.user.id}/></div></main>;
}