"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import { isStrongPassword } from "@/utils/validation";
import ErrorState from "@/components/ErrorState";

export default function ResetPasswordPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState("");
  const [resetPassword, state] = useResetPasswordMutation();

  return (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#F5F8FF] px-5 py-10">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setValidationError("");
          if (!isStrongPassword(password)) return setValidationError("Password must be 12+ characters and include uppercase, lowercase, number, and symbol.");
          if (password !== confirmPassword) return setValidationError("Passwords do not match.");
          resetPassword({ token: token.trim(), password });
        }}
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <Link href="/auth/signin" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500"><FiArrowLeft /> Back to sign in</Link>
        <h1 className="mt-5 text-2xl font-bold text-[#102344]">Reset password</h1>
        {validationError && <div className="mt-4"><ErrorState message={validationError} /></div>}
        {state.error && <div className="mt-4"><ErrorState message={state.error.data?.message || "Password reset failed."} /></div>}
        {state.isSuccess && <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">Password reset successfully. You can now sign in.</p>}
        <div className="mt-5 space-y-4">
          <div><label htmlFor="token" className="mb-2 block text-sm font-semibold">Reset token</label><input id="token" required minLength={32} maxLength={256} value={token} onChange={(event) => setToken(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" /></div>
          <div><label htmlFor="password" className="mb-2 block text-sm font-semibold">New password</label><input id="password" required type="password" minLength={12} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" /></div>
          <div><label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold">Confirm password</label><input id="confirmPassword" required type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" /></div>
        </div>
        <button disabled={state.isLoading} className="mt-5 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white disabled:opacity-60">{state.isLoading ? "Resetting..." : "Reset password"}</button>
      </form>
    </main>
  );
}
