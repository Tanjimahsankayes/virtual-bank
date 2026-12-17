"use client";

import { useState } from "react";
import { useCreateAccountMutation, useGetCustomersQuery } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

export default function StaffCreateAccountPage() {
  const customersState = useGetCustomersQuery({ page: 1, limit: 100, role: "CUSTOMER" });
  const [create, state] = useCreateAccountMutation();
  const [ownerId, setOwnerId] = useState("");
  const [accountType, setAccountType] = useState("SAVINGS");
  const [nickname, setNickname] = useState("");

  if (customersState.isLoading) return <LoadingState label="Loading customers..." />;
  if (customersState.error) return <ErrorState message="Unable to load customer choices." />;
  const customers = customersState.data?.data?.items || [];

  if (state.isSuccess) {
    const account = state.data?.data?.account;
    return <section className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-8 text-center"><h2 className="text-xl font-bold text-[#102344]">Account created</h2><p className="mt-2 text-sm text-slate-500">{account?.accountNumber}</p><p className="mt-1 text-sm text-slate-500">Status: {account?.status}</p></section>;
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); if (ownerId) create({ ownerId, accountType, nickname: nickname.trim() || undefined }); }} className="mx-auto max-w-xl space-y-5 rounded-3xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold text-[#102344]">Create customer account</h2>
      {state.error && <ErrorState message={state.error.data?.message || "Account creation failed."} />}
      <div><label htmlFor="owner" className="mb-2 block text-sm font-semibold">Customer</label><select id="owner" required value={ownerId} onChange={(event) => setOwnerId(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"><option value="">Select customer</option>{customers.map((customer) => <option key={customer._id} value={customer._id}>{customer.firstName} {customer.lastName} — {customer.email}</option>)}</select></div>
      <div><label htmlFor="type" className="mb-2 block text-sm font-semibold">Account type</label><select id="type" value={accountType} onChange={(event) => setAccountType(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"><option value="SAVINGS">SAVINGS</option><option value="CURRENT">CURRENT</option><option value="BUSINESS">BUSINESS</option></select></div>
      <div><label htmlFor="nickname" className="mb-2 block text-sm font-semibold">Nickname (optional)</label><input id="nickname" maxLength={60} value={nickname} onChange={(event) => setNickname(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
      <button type="button" disabled={state.isLoading || !ownerId} onClick={() => create({ ownerId, accountType, nickname: nickname.trim() || undefined })} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">{state.isLoading ? "Creating..." : "Create account"}</button>
    </form>
  );
}
