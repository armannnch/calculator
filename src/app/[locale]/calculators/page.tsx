"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Flame, X } from "lucide-react";
import CalculatorCard from "@/components/calculators/CalculatorCard";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";
import { getLocalizedCalculators } from "@/lib/localized-data";
import { calculators as baseCalculators } from "@/data/calculators";
import { cn } from "@/lib/utils";

const categoryKeys = ["All", "Finance", "Business", "Productivity", "AI Tools"] as const;

export default function CalculatorsPage() {
  const dict = useDictionary();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const localizedCalculators = useMemo(
    () => getLocalizedCalculators(dict),
    [dict]
  );

  const categoryLabels: Record<string, string> = {
    All: dict.calculatorsPage.all,
    Finance: dict.categories_labels.Finance,
    Business: dict.categories_labels.Business,
    Productivity: dict.categories_labels.Productivity,
    "AI Tools": dict.categories_labels["AI Tools"],
  };

  const filtered = useMemo(() => {
    return localizedCalculators.filter((c) => {
      const base = baseCalculators.find((b) => b.slug === c.slug);
      const matchesSearch =
        search === "" ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesCategory =
        activeCategory === "All" || base?.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory, localizedCalculators]);

  const trending = localizedCalculators.filter((c) =>
    baseCalculators.find((b) => b.slug === c.slug)?.trending
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
            {dict.calculatorsPage.label}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {dict.calculatorsPage.title}
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            {dict.calculatorsPage.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10 space-y-4"
        >
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder={dict.calculatorsPage.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full calc-input rounded-2xl pl-12 pr-12 py-4 text-base"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-white/30" />
            {categoryKeys.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    : "glass text-white/50 border border-white/8 hover:text-white hover:border-white/15"
                )}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </motion.div>

        {activeCategory === "All" && search === "" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mb-14"
          >
            <div className="flex items-center gap-2 mb-6">
              <Flame className="w-5 h-5 text-orange-400" />
              <h2 className="text-lg font-bold text-white">{dict.calculatorsPage.trending}</h2>
            </div>
            <div className="flex gap-3 flex-wrap">
              {trending.map((c) => (
                <LocaleLink
                  key={c.slug}
                  href={`/calculators/${c.slug}`}
                  className="glass border border-white/8 rounded-xl px-4 py-2 text-sm text-white/70 hover:text-white hover:border-white/20 transition-all flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  {c.title}
                </LocaleLink>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-white/40">
            {filtered.length}{" "}
            {filtered.length === 1
              ? dict.calculatorsPage.found
              : dict.calculatorsPage.foundPlural}
            {activeCategory !== "All" &&
              ` ${dict.calculatorsPage.inCategory} ${categoryLabels[activeCategory]}`}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((calc, i) => (
              <CalculatorCard key={calc.slug} calculator={calc} index={i} />
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="text-white/20 text-6xl mb-4">🔍</div>
            <h3 className="text-white/50 text-lg font-medium mb-2">
              {dict.calculatorsPage.noResults}
            </h3>
            <p className="text-white/30 text-sm">{dict.calculatorsPage.noResultsHint}</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              {dict.calculatorsPage.clearFilters}
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-24 glass rounded-2xl p-8 border border-white/8"
        >
          <h2 className="text-xl font-bold text-white mb-4">{dict.calculatorsPage.seoTitle}</h2>
          <p className="text-white/50 text-sm leading-relaxed mb-4">{dict.calculatorsPage.seoBody1}</p>
          <p className="text-white/50 text-sm leading-relaxed">{dict.calculatorsPage.seoBody2}</p>
        </motion.div>
      </div>
    </div>
  );
}
