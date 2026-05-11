import { getAllSlugs, getAllPosts, getPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";
import BlogPostClient from "@/components/blog/BlogPostClient";
import type { BlogPost } from "@/lib/blog";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, "de");
  if (!post) return {};
  return { title: `${post.title} | Klug Insurance Blog`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const [postDe, postEn] = await Promise.all([
    getPostBySlug(slug, "de"),
    getPostBySlug(slug, "en"),
  ]);

  if (!postDe && !postEn) notFound();

  const allPostsDe = getAllPosts("de");
  const allPostsEn = getAllPosts("en");

  const relatedDe = allPostsDe.filter((p) => p.slug !== slug && p.category === (postDe ?? postEn)!.category).slice(0, 2);
  const relatedEn = allPostsEn.filter((p) => p.slug !== slug && p.category === (postEn ?? postDe)!.category).slice(0, 2);

  return (
    <BlogPostClient
      postDe={postDe}
      postEn={postEn}
      relatedDe={relatedDe}
      relatedEn={relatedEn}
    />
  );
}
