"use client";

import { useSelector } from "react-redux";
import { FiShield, FiMail, FiUser, FiCheckCircle } from "react-icons/fi";

export default function ProfilePage() {
  const user = useSelector((state) => state.auth.user);
  const name = `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Customer";

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071B3B] via-[#102F61] to-blue-700 p-6 text-white">
        <div className="relative flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl font-bold">
            {user?.firstName?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <p className="text-sm text-blue-200">Customer profile</p>
            <h2 className="mt-1 text-2xl font-bold">{name}</h2>
            <p className="mt-2 text-sm text-blue-100">{user?.email}</p>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {[
          { label: "Full name", value: name, icon: FiUser },
          { label: "Email", value: user?.email || "Unavailable", icon: FiMail },
          { label: "Role", value: user?.role || "Unavailable", icon: FiShield },
          { label: "Status", value: user?.status || "Unavailable", icon: FiCheckCircle },
        ].map(({ label, value, icon: Icon }) => (
          <article key={label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon /></div>
            <div><p className="text-xs text-slate-400">{label}</p><p className="mt-1 font-bold text-[#102344]">{value}</p></div>
          </article>
        ))}
      </section>
    </div>
  );
}
