"use client";

import Link from "next/link";
import { useGetLoansQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";

export default function LoansPage() {
  const { data, isLoading, error } = useGetLoansQuery({ page: 1, limit: 100 });
  if (isLoading) return <LoadingState label="Loading loans..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load loans."} />;

  const loans = data?.data?.items || [];

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-500">Credit overview</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">My loans</h2>
        </div>
        <Link href="/dashboard/loans/apply" className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">Apply for loan</Link>
      </div>
      {loans.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {loans.map((loan) => (
            <Link key={loan._id} href={`/dashboard/loans/${loan._id}`} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200">
              <div className="flex items-center justify-between">
                <p className="font-bold text-[#102344]">{loan.applicationNumber}</p>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{loan.status}</span>
              </div>
              <p className="mt-5 text-xs text-slate-400">Requested amount</p>
              <p className="mt-1 text-xl font-bold text-[#102344]">{formatMinor(loan.requestedAmountMinor)}</p>
              {loan.approvedAmountMinor != null && (
                <p className="mt-3 text-sm text-slate-500">Approved: {formatMinor(loan.approvedAmountMinor)}</p>
              )}
              {loan.status === "ACTIVE" && (
                <p className="mt-1 text-sm text-slate-500">Outstanding: {formatMinor(loan.outstandingBalanceMinor)}</p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No loan applications" description="You have not submitted a loan application." />
      )}
    </div>
  );
}
