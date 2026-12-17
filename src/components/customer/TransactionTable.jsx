import Link from "next/link";
import { formatMinor } from "@/utils/money";

const statusStyles = {
  COMPLETED: "bg-emerald-50 text-emerald-700",
  PENDING: "bg-amber-50 text-amber-700",
  FAILED: "bg-red-50 text-red-700",
  REVERSED: "bg-slate-100 text-slate-700",
};

export default function TransactionTable({ transactions = [], basePath = "/dashboard/transactions" }) {
  if (!transactions.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
        No transactions to display.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left">
        <thead>
          <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
            <th className="px-4 py-3 font-semibold">Reference</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">Amount</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction._id} className="border-b border-slate-100 text-sm last:border-0">
              <td className="px-4 py-4">
                <Link
                  href={`${basePath}/${transaction._id}`}
                  className="font-semibold text-blue-700 hover:text-blue-900"
                >
                  {transaction.reference}
                </Link>
              </td>
              <td className="px-4 py-4 text-slate-600">{transaction.type}</td>
              <td className="px-4 py-4 font-bold text-[#102344]">
                {formatMinor(transaction.amountMinor)}
              </td>
              <td className="px-4 py-4">
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[transaction.status] || "bg-slate-100 text-slate-700"}`}>
                  {transaction.status}
                </span>
              </td>
              <td className="px-4 py-4 text-slate-500">
                {transaction.createdAt
                  ? new Date(transaction.createdAt).toLocaleString("en-BD")
                  : "Unavailable"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
