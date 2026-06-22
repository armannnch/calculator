"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight, Calculator } from "lucide-react";
import LocaleLink from "@/components/ui/LocaleLink";
import { BlogPost } from "@/types";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/i18n/client";

const categoryColors: Record<string, string> = {
  Finance: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Career: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  Productivity: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
};

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const dict = useDictionary();
  const colorClass = categoryColors[post.category] ?? categoryColors.Finance;
  const categoryLabel =
    dict.blogCategories[post.category as keyof typeof dict.blogCategories] ?? post.category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
    >
      <LocaleLink href={`/blog/${post.slug}`} className="block group h-full">
        <div className="h-full glass rounded-2xl p-6 border border-white/8 hover:border-white/15 transition-all duration-300 hover:shadow-xl hover:shadow-black/30 space-y-4">
          {/* Category */}
          <span className={cn("inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border", colorClass)}>
            {categoryLabel}
          </span>

          {/* Title */}
          <h3 className="text-white font-semibold leading-snug group-hover:text-blue-300 transition-colors">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-white/50 text-sm leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          {/* Related calculators */}
          {post.relatedCalculators.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <Calculator className="w-3 h-3 text-white/20" />
              {post.relatedCalculators.slice(0, 2).map((slug) => (
                <span key={slug} className="text-xs text-white/25 bg-white/5 px-2 py-0.5 rounded-full">
                  {slug.replace(/-/g, " ")}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5 text-xs text-white/30">
              <Clock className="w-3 h-3" />
              {post.readingTime}
            </div>
            <span className="flex items-center gap-1 text-xs text-blue-400 group-hover:text-blue-300 transition-colors font-medium">
              {dict.blogPage.readMore}
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </LocaleLink>
    </motion.div>
  );
}
