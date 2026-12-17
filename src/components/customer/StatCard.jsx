export default function StatCard({ icon: Icon, label, value, accent = "blue" }) {
  const accentClasses =
    accent === "emerald"
      ? "bg-emerald-50 text-emerald-600"
      : accent === "slate"
        ? "bg-slate-100 text-slate-600"
        : "bg-blue-50 text-blue-600";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {label}
          </p>
          <p className="mt-3 text-2xl font-bold text-[#102344]">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accentClasses}`}>
            <Icon size={21} />
          </div>
        )}
      </div>
    </article>
  );
}
