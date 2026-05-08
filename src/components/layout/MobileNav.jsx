import { navigationItems } from "../../constants/nav";

function MobileNav() {
  return (
    <nav className="fixed inset-x-3 bottom-4 z-50 rounded-[28px] border border-white/10 bg-black/25 px-2 py-2 shadow-panel backdrop-blur-2xl xl:hidden">
      <div className="grid grid-cols-6 gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] text-slate-300 transition hover:bg-white/8"
            >
              <Icon className="h-4 w-4 text-neon-cyan" />
              <span>{item.label.split(" ")[0]}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;
