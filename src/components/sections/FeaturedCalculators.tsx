"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CalculatorCard from "@/components/calculators/CalculatorCard";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";
import { calculators } from "@/data/calculators";
import { getLocalizedCalculators } from "@/lib/localized-data";
import { useMemo } from "react";

export default function FeaturedCalculators() {
  const dict = useDictionary();
  const featured = useMemo(() => {
    const localized = getLocalizedCalculators(dict);
    return localized.filter((c) => calculators.find((b) => b.slug === c.slug)?.featured);
  }, [dict]);

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              {dict.featured.label}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              {dict.featured.title}
            </h2>
            <p className="text-white/50 mt-2 max-w-xl">{dict.featured.subtitle}</p>
          </div>
          <LocaleLink
            href="/calculators"
            className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-300 transition-colors shrink-0 group"
          >
            {dict.featured.viewAll}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </LocaleLink>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((calc, i) => (
            <CalculatorCard key={calc.slug} calculator={calc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
