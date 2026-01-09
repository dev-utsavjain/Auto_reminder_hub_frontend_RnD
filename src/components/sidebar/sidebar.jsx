import SidebarItem from "./SidebarItem";
import { mainMenu, configMenu } from "../../data/sidebar";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-white dark:bg-[#111921]">
      <nav className="flex-1 px-4 py-6 space-y-6">
        <div>
          <p className="px-2 text-xs font-semibold uppercase text-slate-400">Main</p>
          {mainMenu.map(item => (
            <SidebarItem key={item.label} {...item} />
          ))}
        </div>

        <div>
          <p className="px-2 text-xs font-semibold uppercase text-slate-400">
            Configuration
          </p>
          {configMenu.map(item => (
            <SidebarItem key={item.label} {...item} />
          ))}
        </div>
      </nav>
    </aside>
  );
}
