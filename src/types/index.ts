export interface Calculator {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  category: CalculatorCategory;
  icon: string;
  trending?: boolean;
  featured?: boolean;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  relatedCalculators: string[];
}

export type CalculatorCategory =
  | "Finance"
  | "Business"
  | "Productivity"
  | "AI Tools";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readingTime: string;
  relatedCalculators: string[];
  coverImage?: string;
}

export type BlogCategory = "Finance" | "Career" | "Productivity";

export interface CalculatorField {
  id: string;
  label: string;
  type: "number" | "select" | "range";
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number | string;
  prefix?: string;
  suffix?: string;
  options?: { value: string; label: string }[];
  helpText?: string;
}
