"use client";

import { useState } from "react";
import { useApplyLoanMutation, useGetAccountsQuery } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { currencyToMinor } from "@/utils/money";

export default function ApplyLoanPage() {
  const accountsState = useGetAccountsQuery({ page: 1, limit: 100 });
  const [apply, state] = useApplyLoanMutation();
  const [form, setForm] = useState({
    accountId: "",
    loanType: "",
    requestedAmount: "",
    durationMonths: "12",
    monthlyIncome: "",
    employmentStatus: "",
    description: "",
  });

  if (accountsState.isLoading) return <LoadingState label="Loading accounts..." />;
  if (accountsState.error) return <ErrorState message={accountsState.error.data?.message || "Unable to load accounts."} />;
  const accounts = accountsState.data?.data?.items || [];

  const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  if (state.isSuccess) {
    const loan = state.data?.data?.loan;
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-amber-200 bg-white p-8 text-center">
        <h2 className="text-2xl font-bold text-[#102344]">Loan application submitted</h2>
        <p className="mt-3 text-sm text-slate-500">Application: {loan?.applicationNumber}</p>
        <p className="mt-1 text-sm text-slate-500">Status: {loan?.status}</p>
      </section>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const requestedAmountMinor = currencyToMinor(form.requestedAmount);
        const monthlyIncomeMinor = currencyToMinor(form.monthlyIncome);
        if (!requestedAmountMinor || monthlyIncomeMinor === null) return;
        apply({
          accountId: form.accountId,
          loanType: form.loanType.trim(),
          requestedAmountMinor,
          durationMonths: Number(form.durationMonths),
          monthlyIncomeMinor,
          employmentStatus: form.employmentStatus.trim(),
          description: form.description.trim() || undefined,
        });
      }}
      className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[#102344]">Apply for a loan</h2>
      {state.error && <ErrorState message={state.error.data?.message || "Loan application failed."} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="account" className="mb-2 block text-sm font-semibold">Funding account</label>
          <select id="account" required value={form.accountId} onChange={(event) => set("accountId", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm">
            <option value="">Select account</option>
            {accounts.map((account) => <option key={account._id} value={account._id}>{account.accountNumber}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="loanType" className="mb-2 block text-sm font-semibold">Loan type</label>
          <input id="loanType" required minLength={2} maxLength={80} value={form.loanType} onChange={(event) => set("loanType", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="amount" className="mb-2 block text-sm font-semibold">Requested amount</label>
          <input id="amount" required inputMode="decimal" value={form.requestedAmount} onChange={(event) => set("requestedAmount", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="duration" className="mb-2 block text-sm font-semibold">Duration (months)</label>
          <input id="duration" required type="number" min={1} max={360} value={form.durationMonths} onChange={(event) => set("durationMonths", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="income" className="mb-2 block text-sm font-semibold">Monthly income</label>
          <input id="income" required inputMode="decimal" value={form.monthlyIncome} onChange={(event) => set("monthlyIncome", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <div>
          <label htmlFor="employment" className="mb-2 block text-sm font-semibold">Employment status</label>
          <input id="employment" required maxLength={100} value={form.employmentStatus} onChange={(event) => set("employmentStatus", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="mb-2 block text-sm font-semibold">Description (optional)</label>
          <textarea id="description" maxLength={2000} value={form.description} onChange={(event) => set("description", event.target.value)} className="min-h-24 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
      </div>
      <button disabled={state.isLoading} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">
        {state.isLoading ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}
