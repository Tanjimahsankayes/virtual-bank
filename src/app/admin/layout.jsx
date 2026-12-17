import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import { USER_ROLES } from "@/constants/roles";

export default function AdminDashboardLayout({ children }) {
  return (
    <AuthGuard allowedRole={USER_ROLES.ADMIN}>
      <DashboardShell
        role="admin"
        title="Administration"
        subtitle="Secure bank-wide administration workspace."
      >
        {children}
      </DashboardShell>
    </AuthGuard>
  );
}
