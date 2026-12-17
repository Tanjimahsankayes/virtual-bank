import { FiTool } from "react-icons/fi";

export default function StaffWithdrawalsPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600"><FiTool /></div>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">The backend provides withdrawal review and approval endpoints, but no authenticated withdrawal-request listing endpoint. A request cannot be selected safely without <code>GET /withdrawals/requests</code> or an equivalent detail endpoint.</p>
    </section>
  );
}
