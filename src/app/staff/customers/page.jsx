"use client";

import Link from "next/link";
import { useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { useGetCustomersQuery } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function StaffCustomersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("CUSTOMER");
  const [status, setStatus] = useState("");
  const { data, isLoading, error } = useGetCustomersQuery({ page, limit: 20, search: search || undefined, role, status: status || undefined });

  if (isLoading) return <LoadingState label="Loading customers..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load customers."} />;

  const customers = data?.data?.items || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div><p className="text-sm text-slate-500">Customer directory</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">Customers</h2></div>
        <Link href="/staff/customers/register" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"><FiPlus /> Register customer</Link>
      </div>
      <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <div className="relative"><FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search name or email" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm" /></div>
        <input type="hidden" value={role} readOnly />
        <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="">All statuses</option><option value="PENDING_VERIFICATION">PENDING_VERIFICATION</option><option value="ACTIVE">ACTIVE</option><option value="SUSPENDED">SUSPENDED</option><option value="BLOCKED">BLOCKED</option></select>
      </section>
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5">
        {customers.length ? (
          <div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead><tr className="border-b text-xs uppercase text-slate-400"><th className="px-3 py-3">Customer</th><th className="px-3 py-3">Email</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Actions</th></tr></thead><tbody>{customers.map((customer) => <tr key={customer._id} className="border-b last:border-0"><td className="px-3 py-4 font-bold text-[#102344]">{customer.firstName} {customer.lastName}</td><td className="px-3 py-4 text-slate-600">{customer.email}</td><td className="px-3 py-4"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold">{customer.status}</span></td><td className="px-3 py-4"><Link href={`/staff/customers/${customer._id}`} className="font-bold text-blue-600">View</Link></td></tr>)}</tbody></table></div>
        ) : <EmptyState title="No customers found" />}
        {pagination && pagination.pages > 1 && (
          <div className="mt-5 flex justify-between"><button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Previous</button><span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</span><button disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Next</button></div>
        )}
      </section>
    </div>
  );
}
