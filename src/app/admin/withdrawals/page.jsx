import { FiTool } from "react-icons/fi";

export default function AdminWithdrawalsPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600"><FiTool /></div>
      <h2 className="mt-5 text-xl font-bold text-[#102344]">Withdrawal request listing unavailable</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">The backend provides withdrawal submission and review endpoints, but no authenticated withdrawal-request listing endpoint. Real approval/rejection workflows require <code>GET /withdrawals/requests</code>.</p>
    </section>
  );
}
