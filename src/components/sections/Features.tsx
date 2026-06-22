"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Code2, TrendingUp, Globe, Smartphone } from "lucide-react";
import { useDictionary } from "@/i18n/client";

export default function Features() {
  const dict = useDictionary();

  const features = [
    { icon: Zap, ...dict.features.items.instant, color: "text-yellow-400 bg-yellow-400/10" },
    { icon: Shield, ...dict.features.items.privacy, color: "text-blue-400 bg-blue-400/10" },
    { icon: TrendingUp, ...dict.features.items.verified, color: "text-green-400 bg-green-400/10" },
    { icon: Code2, ...dict.features.items.accuracy, color: "text-purple-400 bg-purple-400/10" },
    { icon: Globe, ...dict.features.items.updated, color: "text-cyan-400 bg-cyan-400/10" },
    { icon: Smartphone, ...dict.features.items.responsive, color: "text-orange-400 bg-orange-400/10" },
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
          <div className="text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-3">
            {dict.features.label}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            {dict.features.title}
          </h2>
          <p className="text-white/50 max-w-lg mx-auto">{dict.features.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass rounded-2xl p-6 border border-white/8 hover:border-white/15 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
