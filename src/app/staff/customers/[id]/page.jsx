"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { useGetCustomerQuery, useVerifyCustomerMutation } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

export default function StaffCustomerDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetCustomerQuery(params.id);
  const [verify, verifyState] = useVerifyCustomerMutation();
  if (isLoading) return <LoadingState label="Loading customer..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load customer."} />;
  const result = data?.data;
  const customer = result?.user;
  const accounts = result?.accounts || [];
  if (!customer) return <ErrorState message="Customer information is unavailable." />;

  return (
    <div className="space-y-5">
      <Link href="/staff/customers" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to customers</Link>
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm text-slate-500">Customer profile</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">{customer.firstName} {customer.lastName}</h2><p className="mt-2 text-sm text-slate-500">{customer.email}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{customer.status}</span></div>
        {customer.status !== "ACTIVE" && <button disabled={verifyState.isLoading} onClick={() => verify(customer._id)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white disabled:opacity-60"><FiCheckCircle /> {verifyState.isLoading ? "Verifying..." : "Verify customer"}</button>}
        {verifyState.isSuccess && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Customer verified successfully.</p>}
        {verifyState.error && <div className="mt-4"><ErrorState message={verifyState.error.data?.message || "Verification failed."} /></div>}
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-bold text-[#102344]">Customer accounts</h3>{accounts.length ? <div className="mt-4 grid gap-3 md:grid-cols-2">{accounts.map((account) => <Link key={account._id} href={`/staff/accounts/${account._id}`} className="rounded-2xl border border-slate-200 p-4"><p className="font-bold text-[#102344]">{account.accountNumber}</p><p className="mt-1 text-sm text-slate-500">{account.accountType} • {account.status}</p></Link>)}</div> : <p className="mt-3 text-sm text-slate-500">No accounts are assigned to this customer.</p>}</section>
    </div>
  );
}
