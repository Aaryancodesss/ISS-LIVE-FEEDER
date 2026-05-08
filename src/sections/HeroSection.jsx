import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Clock3, Radio, SatelliteDish } from "lucide-react";
import { heroStats, floatingSignals, systemIndicators } from "../constants/nav";
import MagneticButton from "../components/ui/MagneticButton";
import TiltCard from "../components/ui/TiltCard";
import TypingText from "../components/ui/TypingText";
import useDashboardStore from "../store/useDashboardStore";

function HeroSection() {
  const current = useDashboardStore((state) => state.iss.current);

  return (
    <section id="hero" className="relative min-h-[92vh] overflow-hidden rounded-[42px] px-5 py-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 rounded-[42px] border border-white/10 bg-white/[0.04] shadow-panel backdrop-blur-2xl" />
      <div className="absolute inset-0 rounded-[42px] bg-[radial-gradient(circle_at_72%_30%,rgba(114,246,255,0.14),transparent_18%),radial-gradient(circle_at_30%_20%,rgba(169,114,255,0.16),transparent_22%),radial-gradient(circle_at_50%_100%,rgba(91,140,255,0.18),transparent_28%)]" />

      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-7 py-8 lg:py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-neon-cyan">
            <Radio className="h-3.5 w-3.5" />
            LIVE FROM SPACE
          </div>
          <div className="space-y-4">
            <p className="font-display text-sm uppercase tracking-[0.45em] text-slate-400">
              <TypingText
                phrases={[
                  "Telemetry, intelligence, mission rhythm",
                  "Apple-grade clarity meets orbital control",
                  "Mission control with cinematic presence",
                ]}
              />
            </p>
            <h1 className="max-w-[12ch] font-display text-5xl font-bold leading-none sm:text-6xl xl:text-7xl">
              Real-Time Space Intelligence Dashboard
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Track humanity beyond Earth in real time.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <MagneticButton onClick={() => document.getElementById("tracking")?.scrollIntoView({ behavior: "smooth" })}>
              Explore Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              className="bg-white/6"
              onClick={() => window.open("https://www.youtube.com/watch?v=86YLFOog4GM", "_blank", "noopener,noreferrer")}
            >
              View Live Orbit
              <SatelliteDish className="ml-2 h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {heroStats.map((item) => (
              <div key={item.label} className="glass-panel rounded-[24px] px-4 py-4">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{item.label}</p>
                <p className="mt-2 font-display text-xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <Clock3 className="h-4 w-4 text-neon-cyan" />
            <span>{new Date().toLocaleString()}</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-square max-w-[620px]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-neon-cyan/10"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[12%] rounded-full border border-neon-violet/10"
            />
            <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(46,211,255,0.95),rgba(7,17,31,0.4)_38%,rgba(5,8,19,0.2)_52%),radial-gradient(circle_at_45%_55%,rgba(255,255,255,0.18),transparent_16%),radial-gradient(circle_at_60%_68%,rgba(91,140,255,0.4),transparent_20%)] shadow-[0_0_120px_rgba(91,140,255,0.28)]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute left-[18%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-neon-cyan shadow-[0_0_22px_rgba(114,246,255,1)]" />
            </motion.div>

            <div className="absolute inset-0">
              {floatingSignals.map((signal, index) => (
                <motion.div
                  key={signal}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.12 }}
                  className={`glass-panel absolute max-w-[220px] rounded-[26px] px-4 py-3 text-sm text-slate-200 ${
                    index === 0
                      ? "left-0 top-[15%]"
                      : index === 1
                        ? "right-0 top-[22%]"
                        : index === 2
                          ? "bottom-[20%] left-[6%]"
                          : "bottom-[10%] right-[4%]"
                  }`}
                >
                  {signal}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <TiltCard className="glass-panel p-5">
          <p className="section-kicker mb-4">Live systems</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {systemIndicators.map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/8 bg-white/[0.03] px-4 py-4">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{item.label}</p>
                <p className="mt-2 font-display text-2xl">{item.status}</p>
              </div>
            ))}
          </div>
        </TiltCard>

        <div className="glass-panel p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="section-kicker">Orbital snapshot</p>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
              ISS sync
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[26px] border border-neon-cyan/14 bg-neon-cyan/[0.06] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Current region</p>
              <p className="mt-2 font-display text-2xl">{current?.region || "Awaiting sync"}</p>
            </div>
            <div className="rounded-[26px] border border-neon-violet/14 bg-neon-violet/[0.06] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Orbital velocity</p>
              <p className="mt-2 font-display text-2xl">{current?.orbitalVelocity || 27600} km/h</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#tracking"
        className="relative z-10 mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-400"
      >
        Scroll mission deck
        <ArrowDown className="h-4 w-4 animate-bounce text-neon-cyan" />
      </a>
    </section>
  );
}

export default HeroSection;
