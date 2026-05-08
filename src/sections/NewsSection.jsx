import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import useDashboardStore from "../store/useDashboardStore";
import SectionHeading from "../components/ui/SectionHeading";
import SkeletonCard from "../components/ui/SkeletonCard";
import { useDebounce } from "../hooks/useDebounce";
import { categoryAccent } from "../constants/nav";
import { formatDate } from "../utils/format";
import MagneticButton from "../components/ui/MagneticButton";

function NewsSection() {
  const { articles, loading, query, sortBy } = useDashboardStore((state) => state.news);
  const refreshNews = useDashboardStore((state) => state.refreshNews);
  const setNewsQuery = useDashboardStore((state) => state.setNewsQuery);
  const setNewsSort = useDashboardStore((state) => state.setNewsSort);
  const [localQuery, setLocalQuery] = useState(query);
  const debouncedQuery = useDebounce(localQuery, 300);

  useEffect(() => {
    refreshNews();
  }, [refreshNews]);

  useEffect(() => {
    setNewsQuery(debouncedQuery);
  }, [debouncedQuery, setNewsQuery]);

  const filteredArticles = useMemo(() => {
    const list = articles.filter((article) => {
      const haystack = `${article.title} ${article.description} ${article.source}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });

    return [...list].sort((left, right) => {
      if (sortBy === "source") return left.source.localeCompare(right.source);
      return new Date(right.publishedAt) - new Date(left.publishedAt);
    });
  }, [articles, query, sortBy]);

  return (
    <section id="news" className="section-shell">
      <SectionHeading
        kicker="News dashboard"
        title="Latest space, science, and technology briefs"
        copy="LocalStorage caching, animated reveal cards, category accents, search, and sort controls tuned for a premium intelligence-feed experience."
        action={<MagneticButton onClick={refreshNews}>Refresh Category</MagneticButton>}
      />

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto_auto]">
        <label className="glass-panel flex items-center gap-3 rounded-[24px] px-4 py-3">
          <Search className="h-4 w-4 text-neon-cyan" />
          <input
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
            placeholder="Search articles"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
        </label>
        <div className="glass-panel flex items-center gap-3 rounded-[24px] px-4 py-3 text-sm text-slate-300">
          <SlidersHorizontal className="h-4 w-4 text-neon-violet" />
          <select
            value={sortBy}
            onChange={(event) => setNewsSort(event.target.value)}
            className="bg-transparent outline-none"
          >
            <option value="date" className="bg-space-900 text-white">
              Sort by date
            </option>
            <option value="source" className="bg-space-900 text-white">
              Sort by source
            </option>
          </select>
        </div>
        <div className="glass-panel flex items-center justify-center rounded-[24px] px-4 py-3 text-sm text-slate-400">
          15 min cache
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? [...Array(6)].map((_, index) => <SkeletonCard key={index} />)
          : filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06 }}
                className="glass-panel group overflow-hidden rounded-[30px]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={
                      article.image ||
                      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${categoryAccent[article.category] || "from-black/70 to-transparent"} via-black/10 to-transparent`} />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white">
                    {article.category}
                  </span>
                </div>
                <div className="space-y-4 p-5">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                      {article.source} • {formatDate(article.publishedAt)}
                    </p>
                    <h3 className="font-display text-2xl font-semibold leading-tight">{article.title}</h3>
                    <p className="text-sm leading-7 text-slate-400">{article.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">{article.author}</span>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/10 px-4 py-2 text-sm text-neon-cyan"
                    >
                      Read More
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
      </div>
    </section>
  );
}

export default NewsSection;
