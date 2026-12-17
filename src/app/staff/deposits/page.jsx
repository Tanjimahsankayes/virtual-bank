import { FiTool } from "react-icons/fi";

export default function StaffDepositsPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600"><FiTool /></div>
      <h2 className="mt-5 text-xl font-bold text-[#102344]">Deposit request review unavailable</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">The backend provides deposit submission and review endpoints, but no authenticated deposit-request listing endpoint. Real request records cannot be displayed or reviewed without an endpoint such as <code>GET /deposits/requests</code>.</p>
    </section>
  );
}
