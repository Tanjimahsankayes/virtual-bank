"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FiUsers, FiCreditCard, FiArrowDownCircle, FiArrowUpCircle, FiBriefcase, FiActivity } from "react-icons/fi";
import { useGetStaffDashboardQuery } from "@/redux/api/staffApi";
import StatCard from "@/components/customer/StatCard";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import TransactionTable from "@/components/customer/TransactionTable";
import { useSelector } from "react-redux";

export default function StaffDashboardClient() {
  const { data, isLoading, error, refetch } = useGetStaffDashboardQuery();
  const user = useSelector((state) => state.auth.user);

  if (isLoading) return <LoadingState label="Loading staff dashboard..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load staff dashboard."} />;

  const dashboard = data?.data || {};
  const recent = dashboard.recentTransactions || [];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Welcome back</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">{user?.firstName || "Bank Staff"} {user?.lastName || ""}</h2>
        </div>
        <button type="button" onClick={refetch} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">Refresh</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiUsers} label="New customers (30 days)" value={dashboard.customerRegistrationsLast30Days ?? "Unavailable"} />
        <StatCard icon={FiCreditCard} label="Pending deposits" value={dashboard.pendingDepositRequests ?? "Unavailable"} accent="emerald" />
        <StatCard icon={FiArrowUpCircle} label="Pending withdrawals" value={dashboard.pendingWithdrawalRequests ?? "Unavailable"} accent="slate" />
        <StatCard icon={FiBriefcase} label="Loans under review" value={dashboard.loanApplicationsUnderReview ?? "Unavailable"} />
      </div>
      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Register customer", href: "/staff/customers/register", icon: FiUsers },
          { label: "Create account", href: "/staff/accounts/create", icon: FiCreditCard },
          { label: "Review loans", href: "/staff/loans", icon: FiBriefcase },
        ].map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm font-bold text-slate-700 shadow-sm hover:border-blue-200 hover:text-blue-700">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon /></div>{label}
          </Link>
        ))}
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3"><FiActivity className="text-blue-600" /><h3 className="text-lg font-bold text-[#102344]">Recent transactions</h3></div>
        <TransactionTable transactions={recent} basePath="/staff/transactions" />
      </section>
    </motion.div>
  );
}
