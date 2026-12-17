import AuthGuard from "@/components/AuthGuard";
import DashboardShell from "@/components/DashboardShell";
import { USER_ROLES } from "@/constants/roles";

export default function StaffDashboardLayout({ children }) {
  return (
    <AuthGuard allowedRole={USER_ROLES.BANK_STAFF}>
      <DashboardShell
        role="staff"
        title="Bank Staff"
        subtitle="Secure operations workspace for bank staff."
      >
        {children}
      </DashboardShell>
    </AuthGuard>
  );
}
