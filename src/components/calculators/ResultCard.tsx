"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
  color?: "blue" | "purple" | "cyan" | "green";
  description?: string;
}

interface ResultCardProps {
  results: ResultItem[];
  visible: boolean;
  title?: string;
}

const colorMap = {
  blue: "text-blue-400",
  purple: "text-purple-400",
  cyan: "text-cyan-400",
  green: "text-emerald-400",
};

export default function ResultCard({ results, visible, title = "Results" }: ResultCardProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="glass-strong rounded-2xl gradient-border overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 px-6 py-4 border-b border-white/8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <h3 className="font-semibold text-white">{title}</h3>
          </div>

          {/* Results grid */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((result, i) => (
              <motion.div
                key={result.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className={cn(
                  "rounded-xl p-4",
                  result.highlight
                    ? "bg-gradient-to-br from-blue-500/15 to-purple-500/10 border border-blue-500/20 col-span-full"
                    : "bg-white/4 border border-white/6"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-white/50 text-sm">{result.label}</span>
                  {result.description && (
                    <div className="group relative">
                      <Info className="w-3.5 h-3.5 text-white/20 hover:text-white/50 cursor-help transition-colors" />
                      <div className="absolute right-0 bottom-full mb-2 w-48 text-xs text-white/60 glass rounded-lg p-2.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 border border-white/10">
                        {result.description}
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className={cn(
                    "font-bold mt-1 tracking-tight",
                    result.highlight ? "text-2xl text-white" : "text-lg",
                    result.color ? colorMap[result.color] : "text-white"
                  )}
                >
                  {result.value}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
