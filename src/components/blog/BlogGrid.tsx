"use client";

import { useState } from "react";
import { BlogPost } from "@/types";
import BlogCard from "@/components/blog/BlogCard";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/i18n/client";

interface BlogGridProps {
  posts: BlogPost[];
}

export default function BlogGrid({ posts }: BlogGridProps) {
  const dict = useDictionary();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    { key: "All", label: dict.calculatorsPage.all },
    { key: "Finance", label: dict.blogCategories.Finance },
    { key: "Career", label: dict.blogCategories.Career },
    { key: "Productivity", label: dict.blogCategories.Productivity },
  ];

  const filtered = posts.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <div>
      <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
              activeCategory === cat.key
                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                : "glass text-white/50 border border-white/8 hover:text-white hover:border-white/15"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((post, i) => (
          <BlogCard key={post.slug} post={post} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-white/30">{dict.blogPage.noPosts}</div>
      )}
    </div>
  );
}
