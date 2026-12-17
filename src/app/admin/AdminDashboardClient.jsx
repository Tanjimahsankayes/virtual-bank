"use client";

import { motion } from "motion/react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { FiUsers, FiCreditCard, FiActivity, FiBriefcase, FiTrendingUp, FiTrendingDown } from "react-icons/fi";
import { useGetAdminDashboardQuery } from "@/redux/api/adminApi";
import StatCard from "@/components/customer/StatCard";
import TransactionTable from "@/components/customer/TransactionTable";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";
import { useSelector } from "react-redux";

const chartColors = ["#2563eb", "#60a5fa", "#94a3b8", "#0f766e", "#f59e0b"];

export default function AdminDashboardClient() {
  const { data, isLoading, error, refetch } = useGetAdminDashboardQuery();
  const user = useSelector((state) => state.auth.user);
  if (isLoading) return <LoadingState label="Loading administration overview..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load admin dashboard."} />;

  const dashboard = data?.data || {};
  const recent = dashboard.recentTransactions || [];
  const accountDistribution = (dashboard.accountDistribution || []).map((item) => ({ name: item._id || "Unknown", value: item.count }));
  const loanDistribution = (dashboard.loanStatusDistribution || []).map((item) => ({ name: item._id || "Unknown", value: item.count }));

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div><p className="text-sm text-slate-500">Administration overview</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">Welcome, {user?.firstName || "Admin"} {user?.lastName || ""}</h2></div>
        <button type="button" onClick={refetch} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600">Refresh</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FiUsers} label="Customers" value={dashboard.totalCustomers ?? "Unavailable"} />
        <StatCard icon={FiCreditCard} label="Bank accounts" value={dashboard.totalAccounts ?? "Unavailable"} accent="slate" />
        <StatCard icon={FiActivity} label="Transactions" value={dashboard.totalTransactions ?? "Unavailable"} />
        <StatCard icon={FiBriefcase} label="Pending loans" value={dashboard.pendingLoanApplications ?? "Unavailable"} accent="slate" />
        <StatCard icon={FiTrendingUp} label="Deposits" value={formatMinor(dashboard.totalDepositsMinor)} accent="emerald" />
        <StatCard icon={FiTrendingDown} label="Withdrawals" value={formatMinor(dashboard.totalWithdrawalsMinor)} accent="slate" />
        <StatCard icon={FiBriefcase} label="Bank balance" value={formatMinor(dashboard.totalBankBalanceMinor)} />
        <StatCard icon={FiActivity} label="Loan statuses" value={loanDistribution.length ? "Available" : "Unavailable"} accent="slate" />
      </div>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-[#102344]">Account distribution</h3>
          {accountDistribution.length ? <div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={accountDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>{accountDistribution.map((item, index) => <Cell key={item.name} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div> : <EmptyState title="No account distribution data" />}
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-[#102344]">Loan status distribution</h3>
          {loanDistribution.length ? <div className="h-72"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={loanDistribution} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>{loanDistribution.map((item, index) => <Cell key={item.name} fill={chartColors[index % chartColors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div> : <EmptyState title="No loan distribution data" />}
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5"><div className="mb-4"><h3 className="text-lg font-bold text-[#102344]">Recent transactions</h3><p className="mt-1 text-sm text-slate-500">Backend-provided activity</p></div><TransactionTable transactions={recent} basePath="/admin/transactions" /></section>
    </motion.div>
  );
}
