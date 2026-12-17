"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiShield,
  FiUser,
  FiRepeat,
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiFileText,
  FiBell,
  FiBriefcase,
  FiSettings,
  FiUsers,
  FiBarChart2,
} from "react-icons/fi";

const navigationByRole = {
  customer: [
    { label: "Overview", href: "/dashboard", icon: FiGrid },
    { label: "Accounts", href: "/dashboard/accounts", icon: FiShield },
    { label: "Transfer", href: "/dashboard/transfer", icon: FiRepeat },
    { label: "Deposit", href: "/dashboard/deposit", icon: FiArrowDownCircle },
    { label: "Withdraw", href: "/dashboard/withdraw", icon: FiArrowUpCircle },
    { label: "Transactions", href: "/dashboard/transactions", icon: FiFileText },
    { label: "Loans", href: "/dashboard/loans", icon: FiBriefcase },
    { label: "Notifications", href: "/dashboard/notifications", icon: FiBell },
    { label: "My Profile", href: "/dashboard/profile", icon: FiUser },
    { label: "Settings", href: "/dashboard/settings", icon: FiSettings },
  ],
  staff: [
    { label: "Staff Overview", href: "/staff", icon: FiGrid },
    { label: "Customers", href: "/staff/customers", icon: FiUsers },
    { label: "Accounts", href: "/staff/accounts", icon: FiShield },
    { label: "Transactions", href: "/staff/transactions", icon: FiRepeat },
    { label: "Deposit Requests", href: "/staff/deposits", icon: FiArrowDownCircle },
    { label: "Withdrawal Requests", href: "/staff/withdrawals", icon: FiArrowUpCircle },
    { label: "Loan Reviews", href: "/staff/loans", icon: FiBriefcase },
    { label: "Notifications", href: "/staff/notifications", icon: FiBell },
    { label: "Profile", href: "/staff/profile", icon: FiUser },
  ],
  admin: [
    { label: "Admin Overview", href: "/admin", icon: FiGrid },
    { label: "Customers", href: "/admin/customers", icon: FiUsers },
    { label: "Accounts", href: "/admin/accounts", icon: FiShield },
    { label: "Transactions", href: "/admin/transactions", icon: FiRepeat },
    { label: "Deposits", href: "/admin/deposits", icon: FiArrowDownCircle },
    { label: "Withdrawals", href: "/admin/withdrawals", icon: FiArrowUpCircle },
    { label: "Loans", href: "/admin/loans", icon: FiBriefcase },
    { label: "Audit", href: "/admin/audit", icon: FiBarChart2 },
    { label: "Notifications", href: "/admin/notifications", icon: FiBell },
    { label: "Settings", href: "/admin/settings", icon: FiSettings },
    { label: "Profile", href: "/admin/profile", icon: FiUser },
  ],
};

export default function DashboardShell({
  role,
  title,
  subtitle,
  children,
}) {
  const pathname = usePathname();
  const navigation = navigationByRole[role] || [];

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#F5F8FF]">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3 lg:hidden" aria-label={`${role} mobile navigation`}>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                item.href !== "/staff" &&
                item.href !== "/admin" &&
                pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${
                  active ? "bg-blue-50 text-blue-700" : "text-slate-500"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <aside className="hidden border-r border-slate-200/80 bg-white px-4 py-6 lg:block">
          <div className="mb-6 rounded-2xl bg-[#071B3B] p-4 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
              <FiShield size={20} />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              {role}
            </p>
            <p className="mt-1 text-sm font-bold">Virtual Bank</p>
          </div>

          <nav className="space-y-1" aria-label={`${role} navigation`}>
            {navigation.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  item.href !== "/staff" &&
                  item.href !== "/admin" &&
                  pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <header className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              Secure banking workspace
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#102344]">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
