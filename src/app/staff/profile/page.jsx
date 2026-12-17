"use client";

import { useSelector } from "react-redux";

export default function StaffProfilePage() {
  const user = useSelector((state) => state.auth.user);
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-5"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">{user?.firstName?.charAt(0)?.toUpperCase() || "S"}</div><div><p className="text-sm text-slate-500">Bank staff profile</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">{user?.firstName || ""} {user?.lastName || ""}</h2><p className="mt-1 text-sm text-slate-500">{user?.email}</p></div></div>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-slate-50 p-4"><dt className="text-xs text-slate-400">Role</dt><dd className="mt-1 font-bold">{user?.role || "BANK_STAFF"}</dd></div><div className="rounded-2xl bg-slate-50 p-4"><dt className="text-xs text-slate-400">Status</dt><dd className="mt-1 font-bold">{user?.status || "Unavailable"}</dd></div></dl>
    </section>
  );
}
