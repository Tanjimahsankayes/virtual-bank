"use client";

import { useState } from "react";
import { useRegisterCustomerMutation } from "@/redux/api/staffApi";
import { isStrongPassword } from "@/utils/validation";
import ErrorState from "@/components/ErrorState";

export default function RegisterCustomerPage() {
  const [register, state] = useRegisterCustomerMutation();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", password: "" });
  const [validationError, setValidationError] = useState("");
  const set = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  if (state.isSuccess) {
    const customer = state.data?.data?.user;
    return <section className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-8 text-center"><h2 className="text-xl font-bold text-[#102344]">Customer registered</h2><p className="mt-2 text-sm text-slate-500">{customer?.email}</p><p className="mt-1 text-sm text-slate-500">Status: {customer?.status}</p></section>;
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); setValidationError(""); if (!isStrongPassword(form.password)) return setValidationError("Password must be 12+ characters and include uppercase, lowercase, number, and symbol."); register({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim().toLowerCase(), phone: form.phone.trim() || undefined, password: form.password, role: "CUSTOMER" }); }} className="mx-auto max-w-2xl space-y-5 rounded-3xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-bold text-[#102344]">Register customer</h2>
      {validationError && <ErrorState message={validationError} />}
      {state.error && <ErrorState message={state.error.data?.message || "Customer registration failed."} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="firstName" className="mb-2 block text-sm font-semibold">First name</label><input id="firstName" required maxLength={80} value={form.firstName} onChange={(event) => set("firstName", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
        <div><label htmlFor="lastName" className="mb-2 block text-sm font-semibold">Last name</label><input id="lastName" required maxLength={80} value={form.lastName} onChange={(event) => set("lastName", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
        <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email</label><input id="email" required type="email" value={form.email} onChange={(event) => set("email", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
        <div><label htmlFor="phone" className="mb-2 block text-sm font-semibold">Phone (optional)</label><input id="phone" minLength={7} maxLength={30} value={form.phone} onChange={(event) => set("phone", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
        <div className="sm:col-span-2"><label htmlFor="password" className="mb-2 block text-sm font-semibold">Temporary password</label><input id="password" required type="password" minLength={12} maxLength={128} value={form.password} onChange={(event) => set("password", event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
      </div>
      <button disabled={state.isLoading} className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">{state.isLoading ? "Registering..." : "Register customer"}</button>
    </form>
  );
}
