"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft, FiFileText } from "react-icons/fi";
import { useGetAccountQuery, useGetTransactionsQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import TransactionTable from "@/components/customer/TransactionTable";
import { formatMinor } from "@/utils/money";

export default function AccountDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetAccountQuery(params.id);
  const transactionState = useGetTransactionsQuery({ page: 1, limit: 20 });

  if (isLoading) return <LoadingState label="Loading account details..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load this account."} />;

  const account = data?.data?.account;
  if (!account) return <ErrorState message="Account information is unavailable." />;

  const allTransactions = transactionState.data?.data?.items || [];
  const accountTransactions = allTransactions.filter(
    (item) =>
      item.senderAccount?.accountNumber === account.accountNumber ||
      item.receiverAccount?.accountNumber === account.accountNumber,
  );

  return (
    <div className="space-y-6">
      <Link href="/dashboard/accounts" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700">
        <FiArrowLeft /> Back to accounts
      </Link>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-[#071B3B] via-[#102F61] to-blue-700 p-6 text-white shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-blue-200">{account.accountType} account</p>
            <h2 className="mt-2 text-2xl font-bold">{account.accountNumber}</h2>
          </div>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold">{account.status}</span>
        </div>
        <p className="mt-8 text-sm text-blue-200">Available balance</p>
        <p className="mt-1 text-4xl font-bold">{formatMinor(account.balanceMinor)}</p>
        <p className="mt-5 text-xs text-blue-200">
          Opened {account.createdAt ? new Date(account.createdAt).toLocaleDateString("en-BD") : "date unavailable"}
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#102344]">Recent account activity</h3>
          <Link href="/dashboard/statements" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600">
            <FiFileText /> Statements
          </Link>
        </div>
        {transactionState.isLoading ? (
          <LoadingState label="Loading account transactions..." />
        ) : (
          <TransactionTable transactions={accountTransactions} />
        )}
      </section>
    </div>
  );
}
