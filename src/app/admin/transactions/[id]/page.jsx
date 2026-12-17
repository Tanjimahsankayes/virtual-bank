"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { useGetTransactionQuery, useGetReceiptQuery } from "@/redux/api/adminApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { formatMinor } from "@/utils/money";

export default function AdminTransactionDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetTransactionQuery(params.id);
  const receiptState = useGetReceiptQuery(params.id);
  if (isLoading) return <LoadingState label="Loading transaction..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load transaction."} />;
  const transaction = data?.data?.transaction;
  const receipt = receiptState.data?.data?.receipt;
  if (!transaction) return <ErrorState message="Transaction information is unavailable." />;
  return (
    <div className="space-y-5"><Link href="/admin/transactions" className="inline-flex items-center gap-2 text-sm text-slate-500"><FiArrowLeft /> Back to transactions</Link><section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6"><h2 className="text-2xl font-bold text-[#102344]">{receipt?.reference || transaction.reference}</h2><dl className="mt-5 grid gap-4 sm:grid-cols-2"><div><dt className="text-xs text-slate-400">Type</dt><dd className="mt-1 font-bold">{transaction.type}</dd></div><div><dt className="text-xs text-slate-400">Status</dt><dd className="mt-1 font-bold">{transaction.status}</dd></div><div><dt className="text-xs text-slate-400">Amount</dt><dd className="mt-1 font-bold">{formatMinor(transaction.amountMinor)}</dd></div><div><dt className="text-xs text-slate-400">Fee</dt><dd className="mt-1 font-bold">{formatMinor(transaction.feeMinor)}</dd></div><div><dt className="text-xs text-slate-400">Sender</dt><dd className="mt-1 font-bold">{transaction.senderAccount?.accountNumber || "Unavailable"}</dd></div><div><dt className="text-xs text-slate-400">Receiver</dt><dd className="mt-1 font-bold">{transaction.receiverAccount?.accountNumber || "Unavailable"}</dd></div><div className="sm:col-span-2"><dt className="text-xs text-slate-400">Description</dt><dd className="mt-1 font-bold">{transaction.description || "No description"}</dd></div></dl></section></div>
  );
}
