"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { useGetLoansQuery, useGetAccountsQuery, useRepayLoanMutation } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { currencyToMinor, formatMinor } from "@/utils/money";

export default function LoanDetailsPage() {
  const params = useParams();
  const loansState = useGetLoansQuery({ page: 1, limit: 100 });
  const accountsState = useGetAccountsQuery({ page: 1, limit: 100 });
  const [repay, repayState] = useRepayLoanMutation();
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");

  if (loansState.isLoading || accountsState.isLoading) return <LoadingState label="Loading loan details..." />;
  if (loansState.error) return <ErrorState message="Unable to load loan details." />;
  const loan = (loansState.data?.data?.items || []).find((item) => item._id === params.id);
  if (!loan) return <ErrorState message="Loan application was not found in the available loan list." />;

  const accounts = accountsState.data?.data?.items || [];

  return (
    <div className="space-y-5">
      <Link href="/dashboard/loans" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to loans</Link>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div><p className="text-sm text-slate-500">{loan.loanType}</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">{loan.applicationNumber}</h2></div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{loan.status}</span>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div><dt className="text-xs text-slate-400">Requested</dt><dd className="mt-1 font-bold">{formatMinor(loan.requestedAmountMinor)}</dd></div>
          <div><dt className="text-xs text-slate-400">Approved</dt><dd className="mt-1 font-bold">{loan.approvedAmountMinor != null ? formatMinor(loan.approvedAmountMinor) : "Pending"}</dd></div>
          <div><dt className="text-xs text-slate-400">Outstanding</dt><dd className="mt-1 font-bold">{loan.status === "ACTIVE" ? formatMinor(loan.outstandingBalanceMinor) : "Unavailable"}</dd></div>
        </dl>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-[#102344]">Repayment schedule</h3>
        {loan.repaymentSchedule?.length ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm"><thead><tr className="border-b text-xs text-slate-400"><th className="py-3 text-left">Installment</th><th className="py-3 text-left">Due date</th><th className="py-3 text-left">Amount</th><th className="py-3 text-left">Status</th></tr></thead><tbody>{loan.repaymentSchedule.map((item) => <tr key={item.installmentNumber} className="border-b last:border-0"><td className="py-3">{item.installmentNumber}</td><td className="py-3">{new Date(item.dueDate).toLocaleDateString("en-BD")}</td><td className="py-3 font-bold">{formatMinor(item.totalMinor)}</td><td className="py-3">{item.status}</td></tr>)}</tbody></table>
          </div>
        ) : <p className="mt-3 text-sm text-slate-500">No repayment schedule is available yet.</p>}
      </section>

      {loan.status === "ACTIVE" && (
        <form onSubmit={(event) => { event.preventDefault(); const amountMinor = currencyToMinor(amount); if (!amountMinor) return; repay({ loanId: loan._id, accountId, amountMinor }); }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-[#102344]">Make a repayment</h3>
          {repayState.error && <div className="mt-4"><ErrorState message={repayState.error.data?.message || "Repayment failed."} /></div>}
          {repayState.isSuccess && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Repayment completed.</p>}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <select required value={accountId} onChange={(event) => setAccountId(event.target.value)} className="rounded-xl border border-slate-200 px-4 py-3 text-sm"><option value="">Funding account</option>{accounts.map((account) => <option key={account._id} value={account._id}>{account.accountNumber}</option>)}</select>
            <input required inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount" className="rounded-xl border border-slate-200 px-4 py-3 text-sm" />
          </div>
          <button disabled={repayState.isLoading} className="mt-4 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60">{repayState.isLoading ? "Submitting..." : "Submit repayment"}</button>
        </form>
      )}
    </div>
  );
}
