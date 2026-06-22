"use client";

import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, HelpCircle, ExternalLink } from "lucide-react";
import CalculatorEngineWrapper from "@/components/calculators/CalculatorEngineWrapper";
import CalculatorCard from "@/components/calculators/CalculatorCard";
import LocaleLink from "@/components/ui/LocaleLink";
import { Calculator } from "@/types";
import { useDictionary } from "@/i18n/client";
import { calculators as baseCalculators } from "@/data/calculators";
import { getCategoryLabel } from "@/lib/localized-data";

interface FAQItem {
  q: string;
  a: string;
}

interface CalculatorPageClientProps {
  calculator: Calculator;
  relatedCalculators: Calculator[];
  faqs: FAQItem[];
  explanation: { title: string; body: string }[];
}

export default function CalculatorPageClient({
  calculator,
  relatedCalculators,
  faqs,
  explanation,
}: CalculatorPageClientProps) {
  const dict = useDictionary();
  const baseCalc = baseCalculators.find((c) => c.slug === calculator.slug);
  const categoryLabel = getCategoryLabel(baseCalc?.category ?? calculator.category, dict);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mb-8 text-sm text-white/40"
        >
          <LocaleLink href="/" className="hover:text-white/70 transition-colors">
            {dict.calculatorPage.home}
          </LocaleLink>
          <span>/</span>
          <LocaleLink href="/calculators" className="hover:text-white/70 transition-colors">
            {dict.calculatorPage.calculators}
          </LocaleLink>
          <span>/</span>
          <span className="text-white/70">{calculator.title}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/70">
                  {categoryLabel}
                </span>
                {baseCalc?.trending && (
                  <span className="text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full">
                    🔥 {dict.calculatorsPage.trendingBadge}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
                {calculator.title}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed">{calculator.description}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <CalculatorEngineWrapper slug={calculator.slug} title={calculator.title} />
            </motion.div>

            <div className="glass rounded-2xl p-4 border border-white/5 text-center">
              <p className="text-white/20 text-xs">{dict.calculatorPage.advertisement}</p>
              <div className="h-16 flex items-center justify-center">
                <span className="text-white/10 text-sm">Ad Space (728×90)</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2.5 mb-6">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <h2 className="text-xl font-bold text-white">{dict.calculatorPage.howItWorks}</h2>
              </div>
              {explanation.map((section, i) => (
                <div key={i} className="glass rounded-2xl p-6 border border-white/8">
                  <h3 className="text-white font-semibold mb-3">{section.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{section.body}</p>
                </div>
              ))}
            </motion.div>

            {faqs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-2.5 mb-6">
                  <HelpCircle className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-bold text-white">{dict.calculatorPage.faq}</h2>
                </div>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <div key={i} className="glass rounded-2xl p-5 border border-white/8">
                      <h3 className="text-white font-medium text-sm mb-2">{faq.q}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-blue-400" />
                {dict.calculatorPage.relatedCalculators}
              </h3>
              <div className="space-y-3">
                {relatedCalculators.map((related, i) => (
                  <CalculatorCard key={related.slug} calculator={related} index={i} />
                ))}
              </div>
            </motion.div>

            <div className="glass rounded-2xl p-4 border border-white/5 text-center sticky top-24">
              <p className="text-white/20 text-xs">{dict.calculatorPage.advertisement}</p>
              <div className="h-48 flex items-center justify-center">
                <span className="text-white/10 text-sm">Ad Space (300×250)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5">
          <LocaleLink
            href="/calculators"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.calculatorPage.backToAll}
          </LocaleLink>
        </div>
      </div>
    </div>
  );
}
