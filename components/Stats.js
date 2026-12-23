export function StatCard({ label, value }) {
  return (
    <div className="card">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

// গত ৭ দিনের bar chart (library ছাড়া)
export function BarChart({ title, data, field, prefix = "" }) {
  const max = Math.max(1, ...data.map((d) => d[field]));
  return (
    <div className="card">
      <p className="mb-3 font-semibold">{title}</p>
      <div className="flex h-40 items-end gap-2">
        {data.map((d) => (
          <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="text-xs">{d[field] ? `${prefix}${d[field]}` : ""}</span>
            <div className="w-full rounded-t bg-emerald-600" style={{ height: `${(d[field] / max) * 100}%`, minHeight: 2 }} />
            <span className="text-[10px] text-gray-500">{d.day.slice(5)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatusList({ title, counts }) {
  return (
    <div className="card">
      <p className="mb-2 font-semibold">{title}</p>
      <ul className="space-y-1 text-sm">
        {Object.entries(counts).map(([name, n]) => (
          <li key={name} className="flex justify-between"><span>{name}</span><span className="font-medium">{n}</span></li>
        ))}
      </ul>
    </div>
  );
}
