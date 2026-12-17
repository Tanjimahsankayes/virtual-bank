"use client";

import { useState } from "react";
import { useGetAccountsQuery, useSubmitWithdrawalMutation } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { currencyToMinor, formatMinor } from "@/utils/money";

export default function WithdrawPage() {
  const accountsState = useGetAccountsQuery({ page: 1, limit: 100 });
  const [submit, state] = useSubmitWithdrawalMutation();
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState("");

  if (accountsState.isLoading) return <LoadingState label="Loading accounts..." />;
  if (accountsState.error) return <ErrorState message={accountsState.error.data?.message || "Unable to load accounts."} />;
  const accounts = accountsState.data?.data?.items || [];
  const amountMinor = currencyToMinor(amount);

  if (state.isSuccess) {
    const request = state.data?.data?.request;
    return (
      <section className="mx-auto max-w-xl rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-[#102344]">Withdrawal request submitted</h2>
        <p className="mt-3 text-sm text-slate-500">Reference: {request?.requestNumber}</p>
        <p className="mt-1 text-sm text-slate-500">Status: {request?.status}</p>
        <p className="mt-1 text-sm text-slate-500">Amount: {formatMinor(request?.amountMinor)}</p>
      </section>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setValidationError("");
        if (!amountMinor) return setValidationError("Enter a valid positive amount.");
        submit({ accountId, amountMinor, description: description.trim() || undefined });
      }}
      className="mx-auto max-w-xl space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[#102344]">Request a withdrawal</h2>
      {validationError && <ErrorState message={validationError} />}
      {state.error && <ErrorState message={state.error.data?.message || "Withdrawal request failed."} />}
      <div>
        <label htmlFor="account" className="mb-2 block text-sm font-semibold text-slate-700">Account</label>
        <select id="account" required value={accountId} onChange={(event) => setAccountId(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm">
          <option value="">Select account</option>
          {accounts.map((account) => <option key={account._id} value={account._id}>{account.accountNumber} — {formatMinor(account.balanceMinor)}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="amount" className="mb-2 block text-sm font-semibold text-slate-700">Amount</label>
        <input id="amount" required inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" />
      </div>
      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-700">Description (optional)</label>
        <input id="description" maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" />
      </div>
      <button disabled={state.isLoading} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">
        {state.isLoading ? "Submitting..." : "Submit withdrawal request"}
      </button>
      <p className="text-xs leading-5 text-slate-400">Withdrawal requests remain pending until reviewed by bank staff or an administrator.</p>
    </form>
  );
}
