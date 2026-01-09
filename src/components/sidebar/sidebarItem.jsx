export default function SidebarItem({ icon, label, badge, active }) {
  return (
    <a
      href="#"
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition
        ${active
          ? "bg-primary/10 text-primary"
          : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"}
      `}
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
      {label}
      {badge && (
        <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs">
          {badge}
        </span>
      )}
    </a>
  );
}
