"use client";

import Link from "next/link";
import { useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { useGetAccountsQuery } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";

export default function StaffAccountsPage() {
  const [page, setPage] = useState(1);
  const [accountType, setAccountType] = useState("");
  const [status, setStatus] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const { data, isLoading, error } = useGetAccountsQuery({ page, limit: 20, accountType: accountType || undefined, status: status || undefined, ownerId: ownerId || undefined });
  if (isLoading) return <LoadingState label="Loading accounts..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load accounts."} />;
  const accounts = data?.data?.items || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-500">Account operations</p>
          <h2 className="mt-1 text-2xl font-bold text-[#102344]">Accounts</h2>
        </div>
        <Link href="/staff/accounts/create" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white">
          <FiPlus /> Create account
        </Link>
      </div>
      <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <div className="relative"><FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={ownerId} onChange={(event) => { setOwnerId(event.target.value); setPage(1); }} placeholder="Customer ID" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm" /></div>
        <select value={accountType} onChange={(event) => { setAccountType(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="">All types</option><option value="SAVINGS">SAVINGS</option><option value="CURRENT">CURRENT</option><option value="BUSINESS">BUSINESS</option></select>
        <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="">All statuses</option><option value="ACTIVE">ACTIVE</option><option value="INACTIVE">INACTIVE</option><option value="FROZEN">FROZEN</option><option value="BLOCKED">BLOCKED</option></select>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5">{accounts.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{accounts.map((account) => <Link key={account._id} href={`/staff/accounts/${account._id}`} className="rounded-2xl border border-slate-200 p-5 hover:border-blue-200"><div className="flex justify-between"><p className="font-bold text-[#102344]">{account.accountNumber}</p><span className="text-xs font-bold text-slate-500">{account.status}</span></div><p className="mt-3 text-xs text-slate-400">{account.accountType}</p><p className="mt-2 text-xl font-bold text-[#102344]">{formatMinor(account.balanceMinor)}</p></Link>)}</div> : <EmptyState title="No accounts found" />}{pagination && pagination.pages > 1 && <div className="mt-5 flex justify-between"><button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Previous</button><span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</span><button disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Next</button></div>}</section>
    </div>
  );
}
