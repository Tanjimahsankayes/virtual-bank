"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useGetLoansQuery, useDecideLoanMutation } from "@/redux/api/adminApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { formatMinor, currencyToMinor } from "@/utils/money";

export default function AdminLoanDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetLoansQuery({ page: 1, limit: 100 });
  const [decide, decideState] = useDecideLoanMutation();
  const [dialog, setDialog] = useState(null);
  const [approvedAmount, setApprovedAmount] = useState("");
  const [interestBps, setInterestBps] = useState("0");
  const [decisionNote, setDecisionNote] = useState("");

  if (isLoading) return <LoadingState label="Loading loan..." />;
  if (error) return <ErrorState message="Unable to load loan information." />;
  const loan = (data?.data?.items || []).find((item) => item._id === params.id);
  if (!loan) return <ErrorState message="Loan application was not found in the available loan list." />;

  const confirmDecision = async () => {
    if (!dialog) return;
    if (dialog.status === "REJECTED") {
      await decide({ loanId: loan._id, status: "REJECTED", decisionNote: decisionNote.trim() || undefined });
    } else {
      const approvedAmountMinor = approvedAmount ? currencyToMinor(approvedAmount) : undefined;
      await decide({
        loanId: loan._id,
        status: "APPROVED",
        approvedAmountMinor,
        interestRateAnnualBps: Number(interestBps),
        decisionNote: decisionNote.trim() || undefined,
      });
    }
    setDialog(null);
  };

  const pending = ["PENDING", "UNDER_REVIEW"].includes(loan.status);
  return (
    <div className="space-y-5">
      <Link href="/admin/loans" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to loans</Link>
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex justify-between"><div><p className="text-sm text-slate-500">{loan.loanType}</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">{loan.applicationNumber}</h2></div><span className="h-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{loan.status}</span></div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3"><div><dt className="text-xs text-slate-400">Requested</dt><dd className="mt-1 font-bold">{formatMinor(loan.requestedAmountMinor)}</dd></div><div><dt className="text-xs text-slate-400">Approved</dt><dd className="mt-1 font-bold">{loan.approvedAmountMinor != null ? formatMinor(loan.approvedAmountMinor) : "Pending"}</dd></div><div><dt className="text-xs text-slate-400">Outstanding</dt><dd className="mt-1 font-bold">{loan.status === "ACTIVE" ? formatMinor(loan.outstandingBalanceMinor) : "Unavailable"}</dd></div></dl>
      </section>
      {loan.repaymentSchedule?.length ? <section className="rounded-3xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-bold text-[#102344]">Repayment schedule</h3><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[600px] text-sm"><thead><tr className="border-b text-xs text-slate-400"><th className="py-3 text-left">Installment</th><th className="py-3 text-left">Due date</th><th className="py-3 text-left">Amount</th><th className="py-3 text-left">Status</th></tr></thead><tbody>{loan.repaymentSchedule.map((item) => <tr key={item.installmentNumber} className="border-b last:border-0"><td className="py-3">{item.installmentNumber}</td><td className="py-3">{new Date(item.dueDate).toLocaleDateString("en-BD")}</td><td className="py-3 font-bold">{formatMinor(item.totalMinor)}</td><td className="py-3">{item.status}</td></tr>)}</tbody></table></div></section> : <p className="text-sm text-slate-500">No repayment schedule is available.</p>}
      {pending && <section className="rounded-3xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-bold text-[#102344]">Administrative decision</h3>{decideState.error && <div className="mt-4"><ErrorState message={decideState.error.data?.message || "Loan decision failed."} /></div>}<div className="mt-4 grid gap-4 sm:grid-cols-3"><div><label htmlFor="approved" className="mb-2 block text-sm font-semibold">Approved amount (optional)</label><input id="approved" inputMode="decimal" value={approvedAmount} onChange={(event) => setApprovedAmount(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div><div><label htmlFor="bps" className="mb-2 block text-sm font-semibold">Annual rate (basis points)</label><input id="bps" type="number" min={0} max={10000} value={interestBps} onChange={(event) => setInterestBps(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div><div><label htmlFor="note" className="mb-2 block text-sm font-semibold">Decision note</label><input id="note" maxLength={1000} value={decisionNote} onChange={(event) => setDecisionNote(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div></div><div className="mt-5 flex gap-3"><button onClick={() => setDialog({ status: "APPROVED" })} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">Approve</button><button onClick={() => setDialog({ status: "REJECTED" })} className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700">Reject</button></div></section>}
      <ConfirmDialog open={Boolean(dialog)} title={dialog?.status === "APPROVED" ? "Approve loan application?" : "Reject loan application?"} description="This action is financial and final. Confirm before continuing." confirmLabel={dialog?.status === "APPROVED" ? "Approve loan" : "Reject loan"} tone={dialog?.status === "APPROVED" ? "blue" : "red"} onConfirm={confirmDecision} onCancel={() => setDialog(null)} />
    </div>
  );
}
