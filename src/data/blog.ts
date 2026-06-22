import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "compound-interest-power-of-time",
    title: "The Power of Compound Interest: How Time Multiplies Your Wealth",
    excerpt:
      "Discover why Einstein called compound interest the eighth wonder of the world and how starting early can make you a millionaire.",
    category: "Finance",
    publishedAt: "2024-01-15",
    readingTime: "8 min read",
    relatedCalculators: ["compound-interest", "retirement-savings"],
  },
  {
    slug: "freelance-rate-guide-2024",
    title: "How to Set Your Freelance Rate in 2024: The Complete Guide",
    excerpt:
      "Stop undercharging. Learn the exact formula to calculate a freelance rate that covers taxes, expenses, and gives you the lifestyle you want.",
    category: "Career",
    publishedAt: "2024-01-22",
    readingTime: "12 min read",
    relatedCalculators: ["freelance-rate", "salary-after-tax"],
  },
  {
    slug: "mortgage-vs-renting-2024",
    title: "Buying vs Renting in 2024: A Mathematical Breakdown",
    excerpt:
      "Use real numbers to decide whether buying a home or renting makes more financial sense for your specific situation.",
    category: "Finance",
    publishedAt: "2024-02-01",
    readingTime: "10 min read",
    relatedCalculators: ["mortgage", "compound-interest"],
  },
  {
    slug: "ai-cost-optimization-guide",
    title: "Cutting Your AI API Costs by 80%: Practical Strategies",
    excerpt:
      "Running AI features in production is expensive. Learn the techniques top engineers use to dramatically reduce token usage and API costs.",
    category: "Productivity",
    publishedAt: "2024-02-10",
    readingTime: "9 min read",
    relatedCalculators: ["ai-cost-estimator", "roi-calculator"],
  },
  {
    slug: "retirement-savings-by-age",
    title: "How Much Should You Have Saved for Retirement by Age?",
    excerpt:
      "Exact retirement savings benchmarks for every age, plus actionable strategies to catch up if you're behind on your retirement goals.",
    category: "Finance",
    publishedAt: "2024-02-18",
    readingTime: "11 min read",
    relatedCalculators: ["retirement-savings", "compound-interest", "salary-after-tax"],
  },
  {
    slug: "roi-marketing-campaigns",
    title: "Measuring ROI on Marketing Campaigns: The Definitive Guide",
    excerpt:
      "Most businesses track the wrong metrics. Learn how to properly calculate marketing ROI and make every dollar count.",
    category: "Productivity",
    publishedAt: "2024-03-01",
    readingTime: "7 min read",
    relatedCalculators: ["roi-calculator", "ai-cost-estimator"],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}
