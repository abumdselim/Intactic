import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin-auth";
import { AdminShell } from "@/components/admin/shell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SiteControl",
  robots: { index: false, follow: false },
};

/**
 * Protected admin group — every /admin/* route except /admin/login renders
 * through here after the session check (server-side, no flash: the guard
 * redirects strangers to the login screen before anything renders).
 */
export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();
  return <AdminShell>{children}</AdminShell>;
}
