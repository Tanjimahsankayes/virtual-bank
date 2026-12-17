"use client";

import { useState } from "react";
import { useCreateAccountMutation } from "@/redux/api/customerApi";
import ErrorState from "@/components/ErrorState";

export default function CreateAccountPage() {
  const [accountType, setAccountType] = useState("SAVINGS");
  const [nickname, setNickname] = useState("");
  const [createAccount, state] = useCreateAccountMutation();

  return (
    <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-[#102344]">Open a bank account</h2>
      <p className="mt-2 text-sm text-slate-500">Choose an account type. Initial limits and balances are handled by the bank.</p>
      {state.error && <div className="mt-4"><ErrorState message={state.error.data?.message || "Account creation failed."} /></div>}
      {state.isSuccess && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          Account created: {state.data?.data?.account?.accountNumber}
        </div>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          createAccount({ accountType, nickname: nickname.trim() || undefined });
        }}
        className="mt-6 space-y-5"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="accountType">Account type</label>
          <select id="accountType" value={accountType} onChange={(event) => setAccountType(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm">
            <option value="SAVINGS">SAVINGS</option>
            <option value="CURRENT">CURRENT</option>
            <option value="BUSINESS">BUSINESS</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="nickname">Nickname (optional)</label>
          <input id="nickname" value={nickname} onChange={(event) => setNickname(event.target.value)} maxLength={60} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
        </div>
        <button disabled={state.isLoading} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">
          {state.isLoading ? "Creating..." : "Create account"}
        </button>
      </form>
    </section>
  );
}
