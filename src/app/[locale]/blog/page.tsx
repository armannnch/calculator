import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import BlogGrid from "@/components/blog/BlogGrid";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return {
    title: dict.blogPage.title,
    description: dict.blogPage.subtitle,
    openGraph: {
      title: dict.blogPage.title,
      description: dict.blogPage.subtitle,
      url: `https://calchub.io/${locale}/blog`,
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  const localizedPosts = blogPosts.map((post) => {
    const trans = dict.blog[post.slug];
    return trans ? { ...post, title: trans.title, excerpt: trans.excerpt } : post;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
            {dict.blogPage.label}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {dict.blogPage.title}
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">{dict.blogPage.subtitle}</p>
        </div>

        <BlogGrid posts={localizedPosts} />
      </div>
    </div>
  );
}
