"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useGetAccountQuery, useChangeAccountStatusMutation, useUpdateAccountMutation } from "@/redux/api/adminApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import ConfirmDialog from "@/components/ConfirmDialog";
import { formatMinor } from "@/utils/money";

export default function AdminAccountDetailsPage() {
  const params = useParams();
  const { data, isLoading, error } = useGetAccountQuery(params.id);
  const [changeStatus, statusState] = useChangeAccountStatusMutation();
  const [updateAccount, updateState] = useUpdateAccountMutation();
  const [dialog, setDialog] = useState(null);
  const [nickname, setNickname] = useState("");
  const [minimumBalance, setMinimumBalance] = useState("");
  const [singleLimit, setSingleLimit] = useState("");
  const [dailyLimit, setDailyLimit] = useState("");
  if (isLoading) return <LoadingState label="Loading account..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load account."} />;
  const account = data?.data?.account;
  if (!account) return <ErrorState message="Account information is unavailable." />;

  const confirmStatus = async () => {
    if (!dialog) return;
    await changeStatus({ accountId: account._id, status: dialog.status, reason: dialog.reason });
    setDialog(null);
  };

  return (
    <div className="space-y-5">
      <Link href="/admin/accounts" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><FiArrowLeft /> Back to accounts</Link>
      <section className="rounded-3xl bg-gradient-to-br from-[#071B3B] to-blue-700 p-6 text-white">
        <p className="text-sm text-blue-200">{account.accountType}</p><h2 className="mt-2 text-2xl font-bold">{account.accountNumber}</h2><p className="mt-8 text-sm text-blue-200">Balance</p><p className="mt-1 text-4xl font-bold">{formatMinor(account.balanceMinor)}</p><p className="mt-5 text-xs text-blue-200">Status: {account.status}</p>
      </section>
      {statusState.error && <ErrorState message={statusState.error.data?.message || "Status change failed."} />}
      {statusState.isSuccess && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Account status updated.</p>}
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <h3 className="text-lg font-bold text-[#102344]">Account actions</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {account.status !== "ACTIVE" && <button onClick={() => setDialog({ status: "ACTIVE", reason: "Account reactivated by administrator" })} className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white">Activate</button>}
          {account.status !== "INACTIVE" && <button onClick={() => setDialog({ status: "INACTIVE", reason: "Account made inactive by administrator" })} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700">Deactivate</button>}
          {account.status !== "FROZEN" && <button onClick={() => setDialog({ status: "FROZEN", reason: "Account frozen by administrator" })} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-700">Freeze</button>}
          {account.status !== "BLOCKED" && <button onClick={() => setDialog({ status: "BLOCKED", reason: "Account blocked by administrator" })} className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700">Block</button>}
        </div>
      </section>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const toMinor = (value) => {
            if (value === "") return undefined;
            const minor = Number(value);
            return Number.isSafeInteger(minor) && minor >= 0 ? minor : null;
          };
          const minimumBalanceMinor = toMinor(minimumBalance);
          const singleTransactionLimitMinor = toMinor(singleLimit);
          const dailyTransactionLimitMinor = toMinor(dailyLimit);
          if ([minimumBalanceMinor, singleTransactionLimitMinor, dailyTransactionLimitMinor].includes(null)) return;
          updateAccount({
            accountId: account._id,
            nickname: nickname.trim() || undefined,
            minimumBalanceMinor,
            singleTransactionLimitMinor,
            dailyTransactionLimitMinor,
          });
        }}
        className="rounded-3xl border border-slate-200 bg-white p-6"
      >
        <h3 className="text-lg font-bold text-[#102344]">Account restrictions</h3>
        {updateState.error && <div className="mt-4"><ErrorState message={updateState.error.data?.message || "Account update failed."} /></div>}
        {updateState.isSuccess && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Account restrictions updated.</p>}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="nickname" className="mb-2 block text-sm font-semibold">Nickname</label><input id="nickname" value={nickname} onChange={(event) => setNickname(event.target.value)} maxLength={60} placeholder={account.nickname || "Optional"} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
          <div><label htmlFor="minimum" className="mb-2 block text-sm font-semibold">Minimum balance (minor units)</label><input id="minimum" inputMode="numeric" value={minimumBalance} onChange={(event) => setMinimumBalance(event.target.value)} placeholder={String(account.minimumBalanceMinor ?? 0)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
          <div><label htmlFor="single" className="mb-2 block text-sm font-semibold">Single transaction limit (minor units)</label><input id="single" inputMode="numeric" value={singleLimit} onChange={(event) => setSingleLimit(event.target.value)} placeholder={String(account.singleTransactionLimitMinor ?? 0)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
          <div><label htmlFor="daily" className="mb-2 block text-sm font-semibold">Daily transaction limit (minor units)</label><input id="daily" inputMode="numeric" value={dailyLimit} onChange={(event) => setDailyLimit(event.target.value)} placeholder={String(account.dailyTransactionLimitMinor ?? 0)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" /></div>
        </div>
        <button disabled={updateState.isLoading} className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60">Save restrictions</button>
      </form>
      <ConfirmDialog open={Boolean(dialog)} title={`Change account status to ${dialog?.status}?`} description="This administrative action changes account access. Confirm before continuing." confirmLabel="Confirm status change" tone={dialog?.status === "ACTIVE" ? "blue" : "red"} onConfirm={confirmStatus} onCancel={() => setDialog(null)} />
    </div>
  );
}
