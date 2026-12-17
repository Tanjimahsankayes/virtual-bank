import Link from "next/link";
import { FiFileText } from "react-icons/fi";

export default function StatementsPage() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
        <FiFileText size={22} />
      </div>
      <h2 className="mt-5 text-xl font-bold text-[#102344]">Account statements</h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
        PDF statement generation is not available in the current backend API.
        You can view account activity and printable transaction details through
        transaction history.
      </p>
      <Link href="/dashboard/transactions" className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">
        Open transaction history
      </Link>
    </section>
  );
}
