import { FiTool } from "react-icons/fi";

export default function CustomerSettingsPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600"><FiTool size={22} /></div>
      <h2 className="mt-5 text-xl font-bold text-[#102344]">Customer settings</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
        Profile editing, password change, notification preferences, and avatar
        uploads are unavailable because the current backend does not expose
        supported endpoints for these operations.
      </p>
    </section>
  );
}
