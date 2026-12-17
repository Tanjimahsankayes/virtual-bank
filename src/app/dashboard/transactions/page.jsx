"use client";

import { useState } from "react";
import { useGetTransactionsQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import TransactionTable from "@/components/customer/TransactionTable";

export default function TransactionsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const { data, isLoading, error } = useGetTransactionsQuery({
    page,
    limit: 20,
    reference: search || undefined,
    type: type || undefined,
    status: status || undefined,
    from: from || undefined,
    to: to || undefined,
  });

  if (isLoading) return <LoadingState label="Loading transactions..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load transactions."} />;
  const result = data?.data;
  const transactions = result?.items || [];
  const pagination = result?.pagination;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-slate-500">Account activity</p>
        <h2 className="mt-1 text-2xl font-bold text-[#102344]">Transaction history</h2>
      </div>

      <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-5">
        <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Reference" className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
        <select value={type} onChange={(event) => { setType(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="">All types</option>
          <option value="DEPOSIT">DEPOSIT</option>
          <option value="WITHDRAWAL">WITHDRAWAL</option>
          <option value="FUND_TRANSFER">FUND_TRANSFER</option>
          <option value="LOAN_DISBURSEMENT">LOAN_DISBURSEMENT</option>
          <option value="LOAN_REPAYMENT">LOAN_REPAYMENT</option>
        </select>
        <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm">
          <option value="">All statuses</option>
          <option value="PENDING">PENDING</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="FAILED">FAILED</option>
          <option value="REVERSED">REVERSED</option>
        </select>
        <input type="date" value={from} onChange={(event) => { setFrom(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
        <input type="date" value={to} onChange={(event) => { setTo(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        {transactions.length ? <TransactionTable transactions={transactions} /> : <EmptyState title="No transactions found" />}
        {pagination && pagination.pages > 1 && (
          <div className="mt-5 flex items-center justify-between">
            <button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold disabled:opacity-40">Previous</button>
            <span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</span>
            <button disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold disabled:opacity-40">Next</button>
          </div>
        )}
      </section>
    </div>
  );
}
