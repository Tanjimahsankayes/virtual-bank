"use client";

import { useGetNotificationsQuery, useMarkNotificationReadMutation } from "@/redux/api/customerApi";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function NotificationsPage() {
  const { data, isLoading, error } = useGetNotificationsQuery({ page: 1, limit: 50 });
  const [markRead, markState] = useMarkNotificationReadMutation();

  if (isLoading) return <LoadingState label="Loading notifications..." />;
  if (error) return <ErrorState message={error.data?.message || "Unable to load notifications."} />;
  const notifications = data?.data?.items || [];

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm text-slate-500">Updates</p>
        <h2 className="mt-1 text-2xl font-bold text-[#102344]">Notifications</h2>
      </div>
      {notifications.length ? (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <article key={notification._id} className={`rounded-2xl border p-5 ${notification.readAt ? "border-slate-200 bg-white" : "border-blue-200 bg-blue-50/50"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#102344]">{notification.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{notification.message}</p>
                  <p className="mt-3 text-xs text-slate-400">{notification.createdAt ? new Date(notification.createdAt).toLocaleString("en-BD") : "Date unavailable"}</p>
                </div>
                {!notification.readAt && (
                  <button disabled={markState.isLoading} onClick={() => markRead(notification._id)} className="shrink-0 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-bold text-blue-700">
                    Mark read
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No notifications" description="There are no notifications for this account." />
      )}
    </div>
  );
}
