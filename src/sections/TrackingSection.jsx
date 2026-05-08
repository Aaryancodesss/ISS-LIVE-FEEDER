import { useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Gauge, Globe, MapPinned, RefreshCcw, Satellite } from "lucide-react";
import toast from "react-hot-toast";
import useDashboardStore from "../store/useDashboardStore";
import SectionHeading from "../components/ui/SectionHeading";
import LoadingOrb from "../components/ui/LoadingOrb";
import MagneticButton from "../components/ui/MagneticButton";
import ISSMap from "../components/map/ISSMap";
import { formatCoordinate, formatTime } from "../utils/format";

function TrackingSection() {
  const { current, history, loading, lastUpdated } = useDashboardStore((state) => state.iss);
  const refreshIss = useDashboardStore((state) => state.refreshIss);

  useEffect(() => {
    refreshIss();
    const interval = setInterval(refreshIss, 15000);
    return () => clearInterval(interval);
  }, [refreshIss]);

  const handleManualRefresh = async () => {
    toast.loading("Refreshing ISS telemetry...", { id: "iss-refresh" });
    await refreshIss();
    toast.success("ISS telemetry updated", { id: "iss-refresh" });
  };

  return (
    <section id="tracking" className="section-shell">
      <SectionHeading
        kicker="ISS live tracking"
        title="Mission-control orbit intelligence"
        copy="Live coordinates, estimated speed, location context, trajectory trail, and a cinematic radar-inspired map view."
        action={
          <MagneticButton onClick={handleManualRefresh}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            Manual refresh
          </MagneticButton>
        }
      />

      {loading && !current ? (
        <LoadingOrb className="py-20" label="Locking ISS telemetry" />
      ) : (
        <div className="grid gap-5 xl:grid-cols-[0.96fr_1.04fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Globe,
                label: "Latitude",
                value: current ? formatCoordinate(current.latitude, "N", "S") : "--",
              },
              {
                icon: MapPinned,
                label: "Longitude",
                value: current ? formatCoordinate(current.longitude, "E", "W") : "--",
              },
              {
                icon: Gauge,
                label: "Speed",
                value: `${current?.speed || 0} km/h`,
              },
              {
                icon: Activity,
                label: "Region",
                value: current?.region || "Unknown",
              },
              {
                icon: Satellite,
                label: "Altitude Est.",
                value: `${current?.altitude || 408} km`,
              },
              {
                icon: RefreshCcw,
                label: "Tracked Positions",
                value: `${history.length} saved`,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.06 }}
                  className="glass-panel rounded-[28px] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{item.label}</p>
                    <Icon className="h-4 w-4 text-neon-cyan" />
                  </div>
                  <p className="mt-5 font-display text-2xl font-semibold sm:text-3xl">{item.value}</p>
                </motion.div>
              );
            })}

            <div className="glass-panel col-span-full rounded-[28px] p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-300">
                  Telemetry {current?.telemetryStatus || "Nominal"}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                  Last updated {lastUpdated ? formatTime(lastUpdated) : "pending"}
                </span>
              </div>
              <div className="mt-5 h-2 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "88%" }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet"
                />
              </div>
            </div>
          </div>

          <ISSMap current={current} history={history} />
        </div>
      )}
    </section>
  );
}

export default TrackingSection;
