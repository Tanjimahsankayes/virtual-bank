"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { useGetTransactionQuery, useGetReceiptQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { formatMinor } from "@/utils/money";

export default function TransactionDetailsPage() {
  const params = useParams();
  const state = useGetTransactionQuery(params.id);
  const receiptState = useGetReceiptQuery(params.id);

  if (state.isLoading) return <LoadingState label="Loading transaction..." />;
  if (state.error) return <ErrorState message={state.error.data?.message || "Unable to load transaction."} />;

  const transaction = state.data?.data?.transaction;
  const receipt = receiptState.data?.data?.receipt;
  if (!transaction) return <ErrorState message="Transaction information is unavailable." />;

  return (
    <div className="space-y-5">
      <Link href="/dashboard/transactions" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700"><FiArrowLeft /> Back to transactions</Link>
      <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="border-b border-slate-100 pb-5">
          <p className="text-sm text-slate-500">Transaction receipt</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">{receipt?.reference || transaction.reference}</h2>
        </div>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs text-slate-400">Status</dt><dd className="mt-1 font-bold">{transaction.status}</dd></div>
          <div><dt className="text-xs text-slate-400">Type</dt><dd className="mt-1 font-bold">{transaction.type}</dd></div>
          <div><dt className="text-xs text-slate-400">Amount</dt><dd className="mt-1 font-bold">{formatMinor(transaction.amountMinor)}</dd></div>
          <div><dt className="text-xs text-slate-400">Fee</dt><dd className="mt-1 font-bold">{formatMinor(transaction.feeMinor)}</dd></div>
          <div><dt className="text-xs text-slate-400">Date</dt><dd className="mt-1 font-bold">{transaction.createdAt ? new Date(transaction.createdAt).toLocaleString("en-BD") : "Unavailable"}</dd></div>
          <div><dt className="text-xs text-slate-400">Description</dt><dd className="mt-1 font-bold">{transaction.description || "No description"}</dd></div>
        </dl>
      </section>
    </div>
  );
}
