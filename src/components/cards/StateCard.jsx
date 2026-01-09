export default function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#1e293b] p-6 border shadow-card">
      <div className="mb-4 p-2 rounded-lg bg-primary/10 text-primary inline-block">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-slate-500">{title}</p>
    </div>
  );
}
