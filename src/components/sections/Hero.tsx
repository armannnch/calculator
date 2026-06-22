"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import LocaleLink from "@/components/ui/LocaleLink";
import { useDictionary } from "@/i18n/client";

export default function Hero() {
  const dict = useDictionary();

  const stats = [
    { value: "100+", label: dict.hero.statCalculators },
    { value: "2M+", label: dict.hero.statCalculations },
    { value: "99.9%", label: dict.hero.statAccuracy },
  ];

  const trustBadges = [
    { icon: Shield, text: dict.hero.noSignup },
    { icon: Zap, text: dict.hero.instantResults },
    { icon: TrendingUp, text: dict.hero.expertVerified },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-4 py-2 text-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-white/70">
            {dict.hero.badge}{" "}
            <span className="text-white font-medium">{dict.hero.badgeHighlight}</span>{" "}
            {dict.hero.badgeSuffix}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
          <span className="text-white">{dict.hero.title1}</span>
          <br />
          <span className="gradient-text">{dict.hero.title2}</span>
          <br />
          <span className="text-white">{dict.hero.title3}</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10">
          {dict.hero.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center gap-4 mb-12"
      >
        <LocaleLink href="/calculators">
          <Button variant="primary" size="lg">
            {dict.hero.exploreCalculators}
            <ArrowRight className="w-5 h-5" />
          </Button>
        </LocaleLink>
        <LocaleLink href="/blog">
          <Button variant="secondary" size="lg">
            {dict.hero.readBlog}
          </Button>
        </LocaleLink>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-6 mb-16"
      >
        {trustBadges.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-white/40">
            <Icon className="w-4 h-4 text-blue-400/60" />
            {text}
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-3 gap-8 max-w-lg mx-auto"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
            className="text-center"
          >
            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-white/40">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-9 rounded-full border border-white/15 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
