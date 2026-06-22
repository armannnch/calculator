"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";

export default function CTA() {
  const dict = useDictionary();

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-cyan-600/10" />
          <div className="absolute inset-0 glass-strong" />
          <div className="absolute inset-px rounded-3xl border border-white/10" />
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl" />

          <div className="relative px-8 py-16 text-center">
            <div className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/60 mb-6">
              <Zap className="w-3.5 h-3.5 text-yellow-400" />
              {dict.cta.badge}
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-5 leading-tight">
              {dict.cta.title1}
              <br />
              <span className="gradient-text">{dict.cta.title2}</span>
            </h2>
            <p className="text-white/50 text-lg mb-10 max-w-lg mx-auto">{dict.cta.subtitle}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <LocaleLink href="/calculators">
                <Button variant="primary" size="lg">
                  {dict.cta.exploreAll}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </LocaleLink>
              <LocaleLink href="/blog">
                <Button variant="secondary" size="lg">
                  {dict.cta.readGuides}
                </Button>
              </LocaleLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
