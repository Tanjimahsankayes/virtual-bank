"use client";

import { useMemo, useState } from "react";
import { useGetAccountsQuery, useTransferMutation } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { currencyToMinor, formatMinor } from "@/utils/money";

const steps = ["Sender", "Recipient", "Details", "Confirm"];

export default function TransferPage() {
  const accountsState = useGetAccountsQuery({ page: 1, limit: 100 });
  const [transfer, transferState] = useTransferMutation();
  const [step, setStep] = useState(0);
  const [senderAccountId, setSenderAccountId] = useState("");
  const [recipientAccountNumber, setRecipientAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [localError, setLocalError] = useState("");

  const accounts = useMemo(
    () => accountsState.data?.data?.items || [],
    [accountsState.data],
  );
  const sender = useMemo(
    () => accounts.find((account) => account._id === senderAccountId),
    [accounts, senderAccountId],
  );
  const amountMinor = currencyToMinor(amount);

  const next = () => {
    setLocalError("");
    if (step === 0 && !senderAccountId) return setLocalError("Select a sender account.");
    if (step === 1 && !/^VB\d{12}$/.test(recipientAccountNumber.trim())) {
      return setLocalError("Enter a recipient account number in VB + 12-digit format.");
    }
    if (step === 2) {
      if (!amountMinor || amountMinor <= 0) return setLocalError("Enter a positive amount with at most two decimal places.");
    }
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const submit = async () => {
    setLocalError("");
    if (!amountMinor) return;
    try {
      await transfer({
        senderAccountId,
        recipientAccountNumber: recipientAccountNumber.trim(),
        amountMinor,
        description: description.trim() || undefined,
        idempotencyKey: crypto.randomUUID(),
      }).unwrap();
    } catch (_error) {
      // RTK Query exposes the backend response in transferState.
    }
  };

  if (accountsState.isLoading) return <LoadingState label="Loading accounts..." />;
  if (accountsState.error) return <ErrorState message={accountsState.error.data?.message || "Unable to load accounts."} />;

  if (transferState.isSuccess) {
    const result = transferState.data?.data;
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">OK</div>
        <h2 className="mt-5 text-2xl font-bold text-[#102344]">Transfer completed</h2>
        <p className="mt-2 text-sm text-slate-500">Reference: {result?.transferReference}</p>
        <p className="mt-1 text-sm text-slate-500">Amount: {formatMinor(result?.amountMinor)}</p>
        <p className="mt-1 text-sm text-slate-500">Fee: {formatMinor(result?.feeMinor)}</p>
        <button type="button" onClick={() => transferState.reset()} className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">
          Make another transfer
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center gap-2">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-1 items-center">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index <= step ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>{index + 1}</div>
            {index < 3 && <div className={`h-1 flex-1 ${index < step ? "bg-blue-600" : "bg-slate-200"}`} />}
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-[#102344]">Select sender account</h2>
            <div className="mt-5 grid gap-3">
              {accounts.map((account) => (
                <label key={account._id} className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 ${senderAccountId === account._id ? "border-blue-500 bg-blue-50" : "border-slate-200"}`}>
                  <div>
                    <p className="text-sm font-bold text-[#102344]">{account.accountNumber}</p>
                    <p className="text-xs text-slate-500">{account.accountType}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#102344]">{formatMinor(account.balanceMinor)}</p>
                    <input type="radio" name="sender" checked={senderAccountId === account._id} onChange={() => setSenderAccountId(account._id)} />
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-[#102344]">Recipient account</h2>
            <input value={recipientAccountNumber} onChange={(event) => setRecipientAccountNumber(event.target.value.toUpperCase())} placeholder="VB000000000001" className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <h2 className="text-xl font-bold text-[#102344]">Transfer details</h2>
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="amount">Amount</label>
              <input id="amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="description">Description (optional)</label>
              <input id="description" maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-[#102344]">Confirm transfer</h2>
            <dl className="mt-5 space-y-3 rounded-2xl bg-slate-50 p-5 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Sender</dt><dd className="font-bold">{sender?.accountNumber}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Recipient</dt><dd className="font-bold">{recipientAccountNumber}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Amount</dt><dd className="font-bold">{formatMinor(amountMinor)}</dd></div>
              {description && <div className="flex justify-between"><dt className="text-slate-500">Description</dt><dd className="font-bold">{description}</dd></div>}
            </dl>
            {transferState.error && <div className="mt-4"><ErrorState message={transferState.error.data?.message || "Transfer failed."} /></div>}
          </div>
        )}

        {localError && <div className="mt-4"><ErrorState message={localError} /></div>}
        <div className="mt-6 flex justify-between">
          <button type="button" disabled={step === 0} onClick={() => setStep((current) => current - 1)} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 disabled:opacity-40">Back</button>
          {step < 3 ? (
            <button type="button" onClick={next} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white">Continue</button>
          ) : (
            <button type="button" disabled={transferState.isLoading} onClick={submit} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
              {transferState.isLoading ? "Submitting..." : "Confirm and transfer"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
