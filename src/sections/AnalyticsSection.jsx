import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import useDashboardStore from "../store/useDashboardStore";
import SectionHeading from "../components/ui/SectionHeading";

const chartColors = ["#72f6ff", "#5b8cff", "#a972ff"];

function AnalyticsSection() {
  const history = useDashboardStore((state) => state.iss.history);
  const articles = useDashboardStore((state) => state.news.articles);

  const speedSeries = useMemo(
    () =>
      history.slice(-30).map((point, index, array) => ({
        name: `${index + 1}`,
        speed:
          index === 0
            ? 27600
            : Math.round(
                Math.abs(point.latitude - array[index - 1].latitude) * 900 +
                  Math.abs(point.longitude - array[index - 1].longitude) * 420
              ) + 26000,
      })),
    [history]
  );

  const distribution = useMemo(() => {
    const buckets = articles.reduce((accumulator, article) => {
      accumulator[article.category] = (accumulator[article.category] || 0) + 1;
      return accumulator;
    }, {});

    return Object.entries(buckets).map(([name, value]) => ({ name, value }));
  }, [articles]);

  return (
    <section id="analytics" className="section-shell">
      <SectionHeading
        kicker="Analytics and charts"
        title="Cinematic telemetry visualization"
        copy="Speed trend rendering, category distribution, and a map-linked analytic surface designed to feel smooth on mobile and expansive on ultrawide displays."
      />

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass-panel rounded-[30px] p-5">
          <p className="section-kicker mb-4">ISS speed chart</p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={speedSeries}>
                <defs>
                  <linearGradient id="speedFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#72f6ff" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#72f6ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} width={72} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(8, 14, 28, 0.9)",
                    border: "1px solid rgba(114,246,255,0.18)",
                    borderRadius: 18,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="speed"
                  stroke="#72f6ff"
                  fill="url(#speedFill)"
                  strokeWidth={3}
                  activeDot={{ r: 6, fill: "#72f6ff" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-[30px] p-5">
          <p className="section-kicker mb-4">News distribution</p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={4}
                >
                  {distribution.map((entry, index) => (
                    <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(8, 14, 28, 0.9)",
                    border: "1px solid rgba(114,246,255,0.18)",
                    borderRadius: 18,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {distribution.map((item, index) => (
              <div key={item.name} className="rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{item.name}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: chartColors[index % chartColors.length] }} />
                  <span className="font-display text-2xl">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnalyticsSection;
