"use client";

import { useState } from "react";
import { BlogPost } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import { useLanguage } from "@/context/LanguageContext";

interface BlogClientProps {
  postsDe: BlogPost[];
  postsEn: BlogPost[];
  categoriesDe: string[];
  categoriesEn: string[];
}

export default function BlogClient({ postsDe, postsEn, categoriesDe, categoriesEn }: BlogClientProps) {
  const { lang, tr } = useLanguage();
  const posts = lang === "de" ? postsDe : postsEn;
  const categories = lang === "de" ? categoriesDe : categoriesEn;

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory ? posts.filter((p) => p.category === activeCategory) : posts;

  const dateLocale = lang === "de" ? "de-DE" : "en-US";

  return (
    <main>
      <PageHero
        title={tr.blog.heading}
        subtitle={tr.blog.subtitle}
        breadcrumbs={[
          { label: tr.breadcrumbs.home, href: "/" },
          { label: tr.breadcrumbs.blog, href: "/blog" },
        ]}
        dark
      />

      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            <button
              onClick={() => setActiveCategory(null)}
              className={`label-brutal text-[10px] cursor-pointer transition-colors border-black ${
                activeCategory === null
                  ? "bg-black text-white"
                  : "text-[#0D0D0D] hover:bg-black hover:text-white"
              }`}
            >
              {tr.blog.allPosts}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                className={`label-brutal text-[10px] cursor-pointer transition-colors border-black ${
                  activeCategory === cat
                    ? "bg-[#1B3A6B] text-white border-[#1B3A6B]"
                    : "text-[#0D0D0D] hover:bg-black hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Post grid */}
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
              {lang === "de" ? "Keine Beiträge gefunden." : "No posts found."}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((post) => (
                <BlogCard key={post.slug} post={post} dateLocale={dateLocale} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner title={tr.blog.ctaTitle} subtitle={tr.blog.ctaSubtitle} buttonText={tr.cta.defaultButton} />
    </main>
  );
}
