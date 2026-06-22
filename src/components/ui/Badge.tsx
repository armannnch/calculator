import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "finance" | "business" | "productivity" | "ai" | "trending";
  className?: string;
}

const variants = {
  default: "bg-white/10 text-white/70",
  finance: "bg-blue-500/15 text-blue-400 border border-blue-500/20",
  business: "bg-purple-500/15 text-purple-400 border border-purple-500/20",
  productivity: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20",
  ai: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
  trending:
    "bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-300 border border-orange-500/20",
};

const categoryVariantMap: Record<string, keyof typeof variants> = {
  Finance: "finance",
  Business: "business",
  Productivity: "productivity",
  "AI Tools": "ai",
};

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function CategoryBadge({ category }: { category: string }) {
  const variant = categoryVariantMap[category] ?? "default";
  return <Badge variant={variant}>{category}</Badge>;
}
