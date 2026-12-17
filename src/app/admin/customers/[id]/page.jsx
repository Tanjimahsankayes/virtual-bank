"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useGetCustomerQuery, useChangeCustomerStatusMutation } from "@/redux/api/adminApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function AdminCustomerDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetCustomerQuery(params.id);
  const [changeStatus, statusState] = useChangeCustomerStatusMutation();
  const [dialog, setDialog] = useState(null);

  if (isLoading) return <LoadingState label="Loading customer..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load customer."} />;
  const customer = data?.data?.user;
  const accounts = data?.data?.accounts || [];
  if (!customer) return <ErrorState message="Customer information is unavailable." />;

  const confirmStatus = async () => {
    if (!dialog) return;
    await changeStatus({ userId: customer._id, status: dialog.status, reason: dialog.reason });
    setDialog(null);
  };

  return (
    <div className="space-y-5">
      <Link href="/admin/customers" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to customers</Link>
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4"><div><p className="text-sm text-slate-500">Customer administration</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">{customer.firstName} {customer.lastName}</h2><p className="mt-2 text-sm text-slate-500">{customer.email}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{customer.status}</span></div>
        {statusState.error && <div className="mt-4"><ErrorState message={statusState.error.data?.message || "Status change failed."} /></div>}
        {statusState.isSuccess && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Customer status updated.</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          {customer.status !== "ACTIVE" && <button onClick={() => setDialog({ status: "ACTIVE", reason: "Customer reactivated by administrator" })} className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white">Activate</button>}
          {customer.status !== "SUSPENDED" && <button onClick={() => setDialog({ status: "SUSPENDED", reason: "Customer suspended by administrator" })} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-700">Suspend</button>}
          {customer.status !== "BLOCKED" && <button onClick={() => setDialog({ status: "BLOCKED", reason: "Customer blocked by administrator" })} className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700">Block</button>}
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-bold text-[#102344]">Associated accounts</h3>{accounts.length ? <div className="mt-4 grid gap-3 md:grid-cols-2">{accounts.map((account) => <Link key={account._id} href={`/admin/accounts/${account._id}`} className="rounded-2xl border border-slate-200 p-4"><p className="font-bold text-[#102344]">{account.accountNumber}</p><p className="mt-1 text-sm text-slate-500">{account.accountType} • {account.status}</p></Link>)}</div> : <p className="mt-3 text-sm text-slate-500">No associated accounts.</p>}</section>
      <ConfirmDialog open={Boolean(dialog)} title={`${dialog?.status === "ACTIVE" ? "Activate" : dialog?.status === "SUSPENDED" ? "Suspend" : "Block"} customer?`} description="This action changes customer access and may affect banking operations." confirmLabel="Confirm status change" tone={dialog?.status === "ACTIVE" ? "blue" : "red"} onConfirm={confirmStatus} onCancel={() => setDialog(null)} />
    </div>
  );
}
