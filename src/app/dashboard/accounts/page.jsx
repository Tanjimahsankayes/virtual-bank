"use client";

import Link from "next/link";
import { FiCreditCard, FiPlus } from "react-icons/fi";
import { useGetAccountsQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";

export default function AccountsPage() {
  const { data, isLoading, error } = useGetAccountsQuery({ page: 1, limit: 100 });

  if (isLoading) return <LoadingState label="Loading accounts..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load accounts."} />;

  const accounts = data?.data?.items || [];

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-500">Account management</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">My accounts</h2>
        </div>
        <Link href="/dashboard/accounts/new" className="hidden rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white sm:inline-flex">
          <FiPlus className="mr-2" /> Add account
        </Link>
      </div>

      {accounts.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {accounts.map((account) => (
            <Link
              key={account._id}
              href={`/dashboard/accounts/${account._id}`}
              className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <FiCreditCard size={22} />
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${account.status === "ACTIVE" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                  {account.status}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">{account.accountType}</p>
              <p className="mt-1 text-lg font-bold text-[#102344]">{account.accountNumber}</p>
              <p className="mt-5 text-xs text-slate-400">Available balance</p>
              <p className="mt-1 text-2xl font-bold text-[#102344]">{formatMinor(account.balanceMinor)}</p>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No accounts found" description="No bank account is currently assigned to this customer." />
      )}
    </div>
  );
}
