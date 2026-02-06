const tones = {
  slate: {
    accent: "bg-slate-900",
    tint: "bg-slate-50",
    value: "text-slate-900"
  },
  blue: {
    accent: "bg-blue-600",
    tint: "bg-blue-50",
    value: "text-blue-700"
  },
  emerald: {
    accent: "bg-emerald-600",
    tint: "bg-emerald-50",
    value: "text-emerald-700"
  },
  amber: {
    accent: "bg-amber-500",
    tint: "bg-amber-50",
    value: "text-amber-700"
  },
  rose: {
    accent: "bg-rose-600",
    tint: "bg-rose-50",
    value: "text-rose-700"
  },
  violet: {
    accent: "bg-violet-600",
    tint: "bg-violet-50",
    value: "text-violet-700"
  }
};

export default function StatCard({ title, value, tone = "slate", icon }) {
  const t = tones[tone] ?? tones.slate;

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start gap-4">
        <div
          className={`mt-0.5 h-10 w-1.5 rounded-full ${t.accent}`}
          aria-hidden="true"
        />

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
            {title}
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <h3 className={`text-2xl font-extrabold tracking-tight ${t.value}`}>
              {value}
            </h3>
            {icon ? (
              <div
                className={`grid h-10 w-10 place-items-center rounded-2xl ${t.tint}`}
              >
                {icon}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
