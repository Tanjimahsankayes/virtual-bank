"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMail, FiArrowLeft } from "react-icons/fi";
import { useForgotPasswordMutation } from "@/redux/api/authApi";
import ErrorState from "@/components/ErrorState";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [forgotPassword, state] = useForgotPasswordMutation();

  return (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#F5F8FF] px-5 py-10">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          forgotPassword({ email: email.trim().toLowerCase() });
        }}
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <Link href="/auth/signin" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
          <FiArrowLeft /> Back to sign in
        </Link>
        <h1 className="mt-5 text-2xl font-bold text-[#102344]">Forgot password</h1>
        <p className="mt-2 text-sm text-slate-500">Enter your email to request password reset instructions.</p>
        {state.error && <div className="mt-4"><ErrorState message={state.error.data?.message || "Unable to submit reset request."} /></div>}
        {state.isSuccess && <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">If the account exists, reset instructions will be sent.</p>}
        <label htmlFor="email" className="mt-5 block text-sm font-semibold text-slate-700">Email address</label>
        <div className="relative mt-2">
          <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input id="email" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-slate-200 py-3.5 pl-11 pr-4 text-sm" />
        </div>
        <button disabled={state.isLoading} className="mt-5 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">
          {state.isLoading ? "Submitting..." : "Request reset"}
        </button>
      </form>
    </main>
  );
}
