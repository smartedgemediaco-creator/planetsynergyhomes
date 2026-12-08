import { requireAdmin } from "@/lib/auth";
import { getDashboardStats } from "@/lib/data";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();
  const stats = await getDashboardStats();

  return (
    <AdminShell session={session} newEnquiries={stats.newEnquiries}>
      {children}
    </AdminShell>
  );
}
