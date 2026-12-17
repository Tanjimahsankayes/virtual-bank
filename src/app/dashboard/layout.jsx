import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import { USER_ROLES } from "@/constants/roles";

export default function CustomerDashboardLayout({ children }) {
  return (
    <AuthGuard allowedRole={USER_ROLES.CUSTOMER}>
      <DashboardShell
        role="customer"
        title="Customer Banking"
        subtitle="Secure access to your Virtual Bank workspace."
      >
        {children}
      </DashboardShell>
    </AuthGuard>
  );
}
