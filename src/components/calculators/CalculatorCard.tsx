"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, Home, DollarSign, BarChart3, PiggyBank,
  Briefcase, CreditCard, Bot, Zap, ArrowRight, Flame
} from "lucide-react";
import { Calculator } from "@/types";
import { cn } from "@/lib/utils";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";
import { getCategoryLabel } from "@/lib/localized-data";
import { calculators as baseCalculators } from "@/data/calculators";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp, Home, DollarSign, BarChart3, PiggyBank,
  Briefcase, CreditCard, Bot, Zap,
};

const categoryGradients: Record<string, string> = {
  Finance: "from-blue-500/20 to-blue-600/5",
  Business: "from-purple-500/20 to-purple-600/5",
  Productivity: "from-cyan-500/20 to-cyan-600/5",
  "AI Tools": "from-emerald-500/20 to-emerald-600/5",
};

const categoryIconColors: Record<string, string> = {
  Finance: "text-blue-400 bg-blue-500/15",
  Business: "text-purple-400 bg-purple-500/15",
  Productivity: "text-cyan-400 bg-cyan-500/15",
  "AI Tools": "text-emerald-400 bg-emerald-500/15",
};

interface CalculatorCardProps {
  calculator: Calculator;
  index?: number;
}

export default function CalculatorCard({ calculator, index = 0 }: CalculatorCardProps) {
  const dict = useDictionary();
  const Icon = iconMap[calculator.icon] ?? Zap;
  const gradient = categoryGradients[calculator.category] ?? "from-blue-500/20 to-blue-600/5";
  const iconColor = categoryIconColors[calculator.category] ?? "text-blue-400 bg-blue-500/15";
  const baseCalc = baseCalculators.find((c) => c.slug === calculator.slug);
  const categoryLabel = getCategoryLabel(baseCalc?.category ?? calculator.category, dict);
  const isTrending = baseCalc?.trending ?? false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      <LocaleLink href={`/calculators/${calculator.slug}`} className="block group h-full">
        <div
          className={cn(
            "relative h-full rounded-2xl p-6 glass border border-white/8",
            "hover:border-white/15 transition-all duration-300",
            "hover:shadow-xl hover:shadow-black/30"
          )}
        >
          {/* Gradient overlay on hover */}
          <div
            className={cn(
              "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br",
              gradient
            )}
          />

          <div className="relative space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center", iconColor)}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2">
                {isTrending && (
                  <span className="flex items-center gap-1 text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full">
                    <Flame className="w-3 h-3" />
                    {dict.calculatorsPage.trendingBadge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/70">
                  {categoryLabel}
                </span>
              </div>
            </div>

            {/* Content */}
            <div>
              <h3 className="font-semibold text-white group-hover:text-blue-300 transition-colors leading-snug mb-1.5">
                {calculator.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                {calculator.shortDescription}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {calculator.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center gap-1.5 text-sm text-blue-400 group-hover:text-blue-300 transition-colors font-medium pt-1">
              {dict.calculatorsPage.calculateNow}
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </LocaleLink>
    </motion.div>
  );
}
