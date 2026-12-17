"use client";

import { useState } from "react";
import { useGetLoansQuery, useForwardLoanMutation } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";
import { formatMinor } from "@/utils/money";

export default function StaffLoansPage() {
  const [status, setStatus] = useState("");
  const [noteByLoan, setNoteByLoan] = useState({});
  const { data, isLoading, error } = useGetLoansQuery({ page: 1, limit: 100, status: status || undefined });
  const [forward, forwardState] = useForwardLoanMutation();
  if (isLoading) return <LoadingState label="Loading loan applications..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load loan applications."} />;
  const loans = data?.data?.items || [];
  return (
    <div className="space-y-5">
      <div><p className="text-sm text-slate-500">Loan operations</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">Loan application review</h2></div>
      <section className="rounded-3xl border border-slate-200 bg-white p-4"><select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm"><option value="">All statuses</option><option value="PENDING">PENDING</option><option value="UNDER_REVIEW">UNDER_REVIEW</option><option value="APPROVED">APPROVED</option><option value="REJECTED">REJECTED</option><option value="ACTIVE">ACTIVE</option><option value="COMPLETED">COMPLETED</option></select></section>
      {forwardState.error && <ErrorState message={forwardState.error.data?.message || "Unable to forward loan."} />}
      {forwardState.isSuccess && <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">Loan forwarded for administrative review.</p>}
      {loans.length ? <div className="grid gap-4 md:grid-cols-2">{loans.map((loan) => <article key={loan._id} className="rounded-3xl border border-slate-200 bg-white p-5"><div className="flex justify-between"><div><p className="text-xs text-slate-400">{loan.applicationNumber}</p><p className="mt-1 font-bold text-[#102344]">{loan.loanType}</p></div><span className="h-fit rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{loan.status}</span></div><dl className="mt-5 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-xs text-slate-400">Requested</dt><dd className="mt-1 font-bold">{formatMinor(loan.requestedAmountMinor)}</dd></div><div><dt className="text-xs text-slate-400">Duration</dt><dd className="mt-1 font-bold">{loan.durationMonths} months</dd></div></dl>{["PENDING", "UNDER_REVIEW"].includes(loan.status) && <div className="mt-5"><textarea value={noteByLoan[loan._id] || ""} onChange={(event) => setNoteByLoan((current) => ({ ...current, [loan._id]: event.target.value }))} maxLength={1000} placeholder="Staff review note" className="min-h-20 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm" /><button disabled={forwardState.isLoading || !(noteByLoan[loan._id] || "").trim()} onClick={() => forward({ loanId: loan._id, staffNote: noteByLoan[loan._id].trim() })} className="mt-3 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60">Forward to Admin</button></div>}</article>)}</div> : <EmptyState title="No loan applications found" />}
    </div>
  );
}
