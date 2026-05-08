import { Github, MoonStar, RefreshCcw, SunMedium } from "lucide-react";
import toast from "react-hot-toast";
import MagneticButton from "../ui/MagneticButton";
import useDashboardStore from "../../store/useDashboardStore";
import { externalLinks } from "../../constants/nav";

function Navbar() {
  const theme = useDashboardStore((state) => state.theme);
  const toggleTheme = useDashboardStore((state) => state.toggleTheme);
  const refreshAll = useDashboardStore((state) => state.refreshAll);

  const handleRefresh = async () => {
    toast.loading("Refreshing live modules...", { id: "refresh" });
    await refreshAll();
    toast.success("Dashboard refreshed", { id: "refresh" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1700px] items-center justify-between gap-3 rounded-[28px] border border-white/10 bg-black/20 px-4 py-3 shadow-panel backdrop-blur-2xl">
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[linear-gradient(135deg,rgba(114,246,255,0.8),rgba(91,140,255,0.9),rgba(169,114,255,0.75))] p-[1px] shadow-glow">
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-space-950/90 font-display text-lg font-bold">
                OX
              </div>
            </div>
            <div>
              <p className="font-display text-lg font-semibold">OrbitalX</p>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Live ISS indicator
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MagneticButton onClick={handleRefresh} className="hidden md:inline-flex">
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh All
          </MagneticButton>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-white/10 bg-white/10 p-3 text-slate-100 backdrop-blur-xl transition hover:border-neon-cyan/30"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          <a
            href={externalLinks.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 bg-white/10 p-3 text-slate-100 backdrop-blur-xl transition hover:border-neon-cyan/30"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
