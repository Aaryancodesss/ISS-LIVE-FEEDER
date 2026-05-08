import { useEffect } from "react";
import { motion } from "framer-motion";
import { Rocket, Users } from "lucide-react";
import useDashboardStore from "../store/useDashboardStore";
import SectionHeading from "../components/ui/SectionHeading";
import SkeletonCard from "../components/ui/SkeletonCard";
import TiltCard from "../components/ui/TiltCard";

function PeopleSection() {
  const { count, list, loading } = useDashboardStore((state) => state.people);
  const refreshPeople = useDashboardStore((state) => state.refreshPeople);

  useEffect(() => {
    refreshPeople();
  }, [refreshPeople]);

  return (
    <section id="people" className="section-shell">
      <SectionHeading
        kicker="People in space"
        title="Crew presence beyond Earth"
        copy="A responsive roster of astronauts currently in orbit, presented with floating glass cards and mission-ready status treatment."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="glass-panel rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Total astronauts</p>
          <p className="mt-3 font-display text-4xl font-bold">{count}</p>
        </div>
        <div className="glass-panel rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Tracked craft</p>
          <p className="mt-3 font-display text-4xl font-bold">{new Set(list.map((item) => item.craft)).size || 0}</p>
        </div>
        <div className="glass-panel rounded-[28px] p-5">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Status</p>
          <p className="mt-3 font-display text-4xl font-bold">Active</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? [...Array(3)].map((_, index) => <SkeletonCard key={index} />)
          : list.map((person, index) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
              >
                <TiltCard className="glass-panel h-full rounded-[30px] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-violet/20">
                      <Users className="h-5 w-5 text-neon-cyan" />
                    </div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-emerald-300">
                      {person.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold">{person.name}</h3>
                  <p className="mt-2 text-slate-400">{person.craft}</p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                    <Rocket className="h-4 w-4 text-neon-violet" />
                    Mission asset currently in space
                  </div>
                </TiltCard>
              </motion.div>
            ))}
      </div>
    </section>
  );
}

export default PeopleSection;
