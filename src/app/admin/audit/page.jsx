"use client";

import { useState } from "react";
import { useGetAuditLogsQuery } from "@/redux/api/adminApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function AdminAuditPage() {
  const [page, setPage] = useState(1);
  const [action, setAction] = useState("");
  const [entityType, setEntityType] = useState("");
  const [actorId, setActorId] = useState("");
  const { data, isLoading, error } = useGetAuditLogsQuery({ page, limit: 20, action: action || undefined, entityType: entityType || undefined, actorId: actorId || undefined });
  if (isLoading) return <LoadingState label="Loading audit logs..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load audit logs."} />;
  const logs = data?.data?.items || [];
  const pagination = data?.data?.pagination;
  return (
    <div className="space-y-5">
      <div><p className="text-sm text-slate-500">Read-only compliance records</p><h2 className="mt-1 text-2xl font-bold text-[#102344]">Audit logs</h2></div>
      <section className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input value={action} onChange={(event) => { setAction(event.target.value); setPage(1); }} placeholder="Action" className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
        <input value={entityType} onChange={(event) => { setEntityType(event.target.value); setPage(1); }} placeholder="Entity type" className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
        <input value={actorId} onChange={(event) => { setActorId(event.target.value); setPage(1); }} placeholder="Actor ID" className="rounded-xl border border-slate-200 px-3 py-3 text-sm" />
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5">{logs.length ? <div className="space-y-3">{logs.map((log) => <article key={log._id} className="rounded-2xl border border-slate-200 p-4"><div className="flex flex-wrap justify-between gap-3"><div><p className="font-bold text-[#102344]">{log.action}</p><p className="mt-1 text-sm text-slate-500">{log.entityType} • {String(log.entityId)}</p></div><p className="text-xs text-slate-400">{log.createdAt ? new Date(log.createdAt).toLocaleString("en-BD") : "Date unavailable"}</p></div><p className="mt-3 text-sm text-slate-500">Actor: {log.actor ? `${log.actor.firstName || ""} ${log.actor.lastName || ""}`.trim() || log.actor.email : "Unavailable"}</p></article>)}</div> : <EmptyState title="No audit records found" />}{pagination && pagination.pages > 1 && <div className="mt-5 flex justify-between"><button disabled={page <= 1} onClick={() => setPage((value) => value - 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Previous</button><span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</span><button disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)} className="rounded-xl border px-4 py-2 text-sm disabled:opacity-40">Next</button></div>}</section>
    </div>
  );
}
