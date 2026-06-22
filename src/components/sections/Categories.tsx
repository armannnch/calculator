"use client";

import { motion } from "framer-motion";
import { DollarSign, BarChart3, Zap, Bot, ArrowRight } from "lucide-react";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";
import { calculators } from "@/data/calculators";

export default function Categories() {
  const dict = useDictionary();

  const categories = [
    {
      name: dict.categories.finance.name,
      icon: DollarSign,
      description: dict.categories.finance.description,
      count: calculators.filter((c) => c.category === "Finance").length,
      color: "from-blue-500/20 to-blue-700/5",
      iconColor: "text-blue-400 bg-blue-500/15",
      borderColor: "hover:border-blue-500/30",
      href: "/calculators?category=Finance",
    },
    {
      name: dict.categories.business.name,
      icon: BarChart3,
      description: dict.categories.business.description,
      count: calculators.filter((c) => c.category === "Business").length,
      color: "from-purple-500/20 to-purple-700/5",
      iconColor: "text-purple-400 bg-purple-500/15",
      borderColor: "hover:border-purple-500/30",
      href: "/calculators?category=Business",
    },
    {
      name: dict.categories.productivity.name,
      icon: Zap,
      description: dict.categories.productivity.description,
      count: calculators.filter((c) => c.category === "Productivity").length,
      color: "from-cyan-500/20 to-cyan-700/5",
      iconColor: "text-cyan-400 bg-cyan-500/15",
      borderColor: "hover:border-cyan-500/30",
      href: "/calculators?category=Productivity",
    },
    {
      name: dict.categories.aiTools.name,
      icon: Bot,
      description: dict.categories.aiTools.description,
      count: calculators.filter((c) => c.category === "AI Tools").length,
      color: "from-emerald-500/20 to-emerald-700/5",
      iconColor: "text-emerald-400 bg-emerald-500/15",
      borderColor: "hover:border-emerald-500/30",
      href: "/calculators?category=AI+Tools",
    },
  ];

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="text-purple-400 text-sm font-semibold uppercase tracking-wider mb-3">
            {dict.categories.label}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {dict.categories.title}
          </h2>
          <p className="text-white/50 mt-3 max-w-lg mx-auto">{dict.categories.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <LocaleLink href={cat.href} className="block group h-full">
                  <div
                    className={`relative h-full rounded-2xl p-6 glass border border-white/8 ${cat.borderColor} transition-all duration-300 hover:shadow-xl hover:shadow-black/30 overflow-hidden`}
                  >
                    <div
                      className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${cat.color}`}
                    />
                    <div className="relative space-y-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.iconColor}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg mb-1">{cat.name}</h3>
                        <p className="text-white/50 text-sm leading-relaxed">{cat.description}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/30 bg-white/5 px-2.5 py-1 rounded-full">
                          {cat.count} {dict.categories.tools}
                        </span>
                        <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </LocaleLink>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
