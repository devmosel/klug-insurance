"use client";

import { useLanguage } from "@/context/LanguageContext";
import { BlogPost } from "@/lib/blog";
import CTABanner from "@/components/ui/CTABanner";
import BlogCard from "@/components/blog/BlogCard";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Props {
  postDe: BlogPost | null;
  postEn: BlogPost | null;
  relatedDe: BlogPost[];
  relatedEn: BlogPost[];
}

export default function BlogPostClient({ postDe, postEn, relatedDe, relatedEn }: Props) {
  const { lang, tr } = useLanguage();

  const post = (lang === "de" ? postDe : postEn) ?? postDe ?? postEn!;
  const related = lang === "de" ? relatedDe : relatedEn;
  const dateLocale = lang === "de" ? "de-DE" : "en-US";

  return (
    <main>
      {/* Post Hero */}
      <section
        className="pt-32 pb-16 text-white border-b-4 border-black"
        style={{ backgroundColor: post.coverColor }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest mb-6 transition-colors border-b-2 border-white/30 hover:border-white pb-0.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {tr.blog.backToBlog}
          </Link>

          <div className="mb-5">
            <span className="label-brutal border-white text-white text-[10px]">
              {post.category}
            </span>
          </div>

          <div className="border-l-[6px] border-white/60 pl-5 mb-6">
            <h1 className="heading-brutal text-white">{post.title}</h1>
          </div>

          <div className="flex items-center gap-6 text-white/70 text-xs font-bold uppercase tracking-wider">
            <span className="flex items-center gap-2">
              <User className="w-3.5 h-3.5" /> {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.date).toLocaleDateString(dateLocale, { month: "long", day: "numeric", year: "numeric" })}
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content! }}
          />
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F8FAFC] border-t-2 border-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-l-[6px] border-[#F5A623] pl-5 mb-8">
              <h2 className="text-2xl font-black text-[#0D0D0D] uppercase tracking-tight">{tr.blog.relatedArticles}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} dateLocale={dateLocale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner buttonText={tr.cta.defaultButton} />
    </main>
  );
}
