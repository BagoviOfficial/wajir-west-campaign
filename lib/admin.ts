import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type AdminRole = "admin" | "editor" | "reviewer" | "publisher";

export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user || session.user.isActive === false) return null;
  return session;
}

export async function requireRole(roles: AdminRole[] = ["admin"]) {
  const session = await getAdminSession();
  if (!session) return null;
  const role = (session.user.role || "editor") as AdminRole;
  if (!roles.includes(role)) return null;
  return session;
}

export async function requireAdminPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
