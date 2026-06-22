import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Calculator, ArrowRight } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { blogContent } from "@/data/blog-content";
import { getDictionary } from "@/i18n/get-dictionary";
import { locales, localizedPath, type Locale } from "@/i18n/config";
import { getLocalizedCalculator } from "@/lib/localized-data";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    blogPosts.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const dict = await getDictionary(locale as Locale);
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const trans = dict.blog[slug];
  const title = trans?.title ?? post.title;
  const description = trans?.excerpt ?? post.excerpt;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://calchub.io/${locale}/blog/${slug}`,
      type: "article",
      publishedTime: post.publishedAt,
    },
    alternates: {
      canonical: `https://calchub.io/${locale}/blog/${slug}`,
      languages: {
        en: `https://calchub.io/en/blog/${slug}`,
        ru: `https://calchub.io/ru/blog/${slug}`,
        hy: `https://calchub.io/hy/blog/${slug}`,
      },
    },
  };
}

const categoryColors: Record<string, string> = {
  Finance: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Career: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  Productivity: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
};

function formatDate(dateStr: string, locale: string) {
  const localeMap: Record<string, string> = { en: "en-US", ru: "ru-RU", hy: "hy-AM" };
  return new Date(dateStr).toLocaleDateString(localeMap[locale] ?? "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const dict = await getDictionary(locale as Locale);
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const content = blogContent[slug];
  if (!content) notFound();

  const trans = dict.blog[slug];
  const title = trans?.title ?? post.title;
  const excerpt = trans?.excerpt ?? post.excerpt;
  const categoryLabel =
    dict.blogCategories[post.category as keyof typeof dict.blogCategories] ?? post.category;

  const colorClass = categoryColors[post.category] ?? categoryColors.Finance;
  const relatedCalcs = post.relatedCalculators
    .map((s) => getLocalizedCalculator(s, dict))
    .filter(Boolean);

  const otherPosts = blogPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map((p) => {
      const t = dict.blog[p.slug];
      return t ? { ...p, title: t.title, excerpt: t.excerpt } : p;
    });

  const lp = (path: string) => localizedPath(locale as Locale, path);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-8 text-sm text-white/40">
          <Link href={lp("/")} className="hover:text-white/70 transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <Link href={lp("/blog")} className="hover:text-white/70 transition-colors">
            {dict.nav.blog}
          </Link>
          <span>/</span>
          <span className="text-white/70 line-clamp-1 max-w-xs">{title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article className="lg:col-span-2">
            <div className="mb-8">
              <span
                className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border ${colorClass} mb-4`}
              >
                {categoryLabel}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                {title}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed mb-6">{excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-white/40">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.publishedAt, locale)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readingTime}
                </span>
              </div>
            </div>

            <div className="border-t border-white/8 mb-8" />

            <div className="prose-custom space-y-4">
              {content.content.trim().split("\n\n").map((block, i) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2 key={i} className="text-2xl font-bold text-white mt-10 mb-4">
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("### ")) {
                  return (
                    <h3 key={i} className="text-lg font-semibold text-white mt-7 mb-3">
                      {block.replace("### ", "")}
                    </h3>
                  );
                }
                if (block.startsWith("| ")) {
                  const rows = block
                    .split("\n")
                    .filter((r) => r.trim() && !r.match(/^\|[-| ]+\|$/));
                  return (
                    <div key={i} className="overflow-x-auto my-6">
                      <table className="w-full glass rounded-xl border border-white/8 overflow-hidden">
                        <tbody>
                          {rows.map((row, j) => {
                            const cells = row.split("|").filter(Boolean).map((c) => c.trim());
                            return (
                              <tr
                                key={j}
                                className={
                                  j === 0
                                    ? "border-b border-white/8"
                                    : "border-b border-white/5 last:border-0"
                                }
                              >
                                {cells.map((cell, k) => (
                                  <td
                                    key={k}
                                    className={`px-4 py-3 text-sm ${j === 0 ? "text-white font-medium" : "text-white/60"}`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                if (block.match(/^[-*] /m)) {
                  const items = block.split("\n").filter((l) => l.match(/^[-*] /));
                  return (
                    <ul key={i} className="space-y-2 my-4">
                      {items.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-white/60 text-sm leading-relaxed"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                          <span
                            dangerouslySetInnerHTML={{
                              __html: item
                                .replace(/^[-*] /, "")
                                .replace(
                                  /\*\*(.+?)\*\*/g,
                                  '<strong class="text-white font-semibold">$1</strong>'
                                ),
                            }}
                          />
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p
                    key={i}
                    className="text-white/60 leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: block.replace(
                        /\*\*(.+?)\*\*/g,
                        '<strong class="text-white font-semibold">$1</strong>'
                      ),
                    }}
                  />
                );
              })}
            </div>

            <div className="border-t border-white/8 mt-12 pt-8">
              <Link
                href={lp("/blog")}
                className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {dict.blogPage.backToBlog}
              </Link>
            </div>
          </article>

          <aside className="space-y-6">
            {relatedCalcs.length > 0 && (
              <div className="glass-strong rounded-2xl p-5 border border-white/10 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-4 h-4 text-blue-400" />
                  <h3 className="font-semibold text-white text-sm">
                    {dict.blogPage.tryCalculators}
                  </h3>
                </div>
                <div className="space-y-2">
                  {relatedCalcs.map(
                    (calc) =>
                      calc && (
                        <Link
                          key={calc.slug}
                          href={lp(`/calculators/${calc.slug}`)}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
                        >
                          <span className="text-sm text-white/70 group-hover:text-white transition-colors">
                            {calc.title}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      )
                  )}
                </div>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-white text-sm mb-4">
                {dict.blogPage.moreArticles}
              </h3>
              <div className="space-y-3">
                {otherPosts.map((p) => (
                  <Link
                    key={p.slug}
                    href={lp(`/blog/${p.slug}`)}
                    className="block glass rounded-xl p-4 border border-white/8 hover:border-white/15 transition-all group"
                  >
                    <span className="text-xs text-white/40 mb-1 block">
                      {dict.blogCategories[p.category as keyof typeof dict.blogCategories]} ·{" "}
                      {p.readingTime}
                    </span>
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors leading-snug line-clamp-2">
                      {p.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
