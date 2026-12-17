"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  FiBriefcase,
  FiCreditCard,
  FiRepeat,
  FiTrendingDown,
  FiTrendingUp,
  FiDollarSign,
  FiArrowDownCircle,
  FiArrowUpCircle,
} from "react-icons/fi";
import { useGetDashboardQuery } from "@/redux/api/customerApi";
import StatCard from "@/components/customer/StatCard";
import MoneyChart from "@/components/customer/MoneyChart";
import TransactionTable from "@/components/customer/TransactionTable";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";
import { useSelector } from "react-redux";

export default function CustomerDashboardClient() {
  const { data, isLoading, error, refetch } = useGetDashboardQuery();
  const user = useSelector((state) => state.auth.user);

  if (isLoading) return <LoadingState label="Loading your banking overview..." />;
  if (error) {
    return (
      <ErrorState
        message={
          error.data?.message ||
          "Unable to load the customer dashboard. Please try again."
        }
      />
    );
  }

  const dashboard = data?.data || {};
  const transactions = dashboard.recentTransactions || [];
  const accountCount = dashboard.accountCount;
  const chartData = [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-slate-500">Welcome back</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">
            {user?.firstName || "Customer"} {user?.lastName || ""}
          </h2>
        </div>
        <button
          type="button"
          onClick={refetch}
          className="self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-blue-200 hover:text-blue-700"
        >
          Refresh overview
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={FiDollarSign}
          label="Available balance"
          value={formatMinor(dashboard.totalAccountBalanceMinor)}
        />
        <StatCard
          icon={FiCreditCard}
          label="Accounts"
          value={accountCount ?? "Unavailable"}
          accent="slate"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Deposits"
          value={formatMinor(dashboard.totalDepositsMinor)}
          accent="emerald"
        />
        <StatCard
          icon={FiTrendingDown}
          label="Outgoing"
          value={formatMinor(dashboard.totalWithdrawalsMinor)}
          accent="slate"
        />
      </div>

      <section className="grid gap-6 xl:grid-cols-[1.55fr_0.45fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-[#102344]">Transaction activity</h3>
            <p className="mt-1 text-sm text-slate-500">Recent account activity</p>
          </div>
          <MoneyChart data={chartData} />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-bold text-[#102344]">Quick actions</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { label: "Transfer", href: "/dashboard/transfer", icon: FiRepeat },
              { label: "Deposit", href: "/dashboard/deposit", icon: FiArrowDownCircle },
              { label: "Withdraw", href: "/dashboard/withdraw", icon: FiArrowUpCircle },
              { label: "Loans", href: "/dashboard/loans", icon: FiBriefcase },
            ].map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="flex min-h-24 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 text-center text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                <Icon className="mb-2 text-blue-600" size={21} />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#102344]">Recent transactions</h3>
            <p className="mt-1 text-sm text-slate-500">Latest confirmed activity</p>
          </div>
          <Link href="/dashboard/transactions" className="text-sm font-bold text-blue-600">
            View all
          </Link>
        </div>
        {transactions.length ? (
          <TransactionTable transactions={transactions} />
        ) : (
          <EmptyState title="No recent transactions" />
        )}
      </section>
    </motion.div>
  );
}
