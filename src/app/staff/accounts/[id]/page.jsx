"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { useGetAccountQuery } from "@/redux/api/staffApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { formatMinor } from "@/utils/money";

export default function StaffAccountDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetAccountQuery(params.id);
  if (isLoading) return <LoadingState label="Loading account..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load account."} />;
  const account = data?.data?.account;
  if (!account) return <ErrorState message="Account information is unavailable." />;
  return (
    <div className="space-y-5">
      <Link href="/staff/accounts" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to accounts</Link>
      <section className="rounded-3xl bg-gradient-to-br from-[#071B3B] to-blue-700 p-6 text-white"><p className="text-sm text-blue-200">{account.accountType}</p><h2 className="mt-2 text-2xl font-bold">{account.accountNumber}</h2><p className="mt-8 text-sm text-blue-200">Balance</p><p className="mt-1 text-4xl font-bold">{formatMinor(account.balanceMinor)}</p><p className="mt-5 text-xs text-blue-200">Status: {account.status}</p></section>
    </div>
  );
}
