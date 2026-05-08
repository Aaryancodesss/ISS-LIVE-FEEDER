import { navigationItems } from "../../constants/nav";

function Sidebar() {
  return (
    <aside className="fixed left-6 top-28 z-30 hidden w-64 xl:block">
      <div className="glass-panel px-4 py-5">
        <p className="section-kicker mb-4">Navigation</p>
        <nav className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
              >
                <Icon className="h-4 w-4 text-neon-cyan" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
