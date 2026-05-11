import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import type { Lang } from "@/lib/translations";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  coverColor: string;
  content?: string;
}

/** Returns the base slug (without language suffix) */
function baseSlug(fileName: string): string {
  return fileName.replace(/\.(en|de)\.md$/, "").replace(/\.md$/, "");
}

export function getAllPosts(lang: Lang = "de"): BlogPost[] {
  const allFiles = fs.readdirSync(postsDirectory);

  // Collect files for the requested language; fall back to .en.md if .de.md missing
  const seen = new Set<string>();
  const chosen: string[] = [];

  const langFiles = allFiles.filter((f) => f.endsWith(`.${lang}.md`));
  const enFiles = allFiles.filter((f) => f.endsWith(".en.md"));

  for (const f of langFiles) {
    const base = baseSlug(f);
    seen.add(base);
    chosen.push(f);
  }
  // fallback: english files whose base slug has no chosen file yet
  for (const f of enFiles) {
    const base = baseSlug(f);
    if (!seen.has(base)) chosen.push(f);
  }

  const posts: BlogPost[] = chosen.map((fileName) => {
    const slug = baseSlug(fileName);
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(fileContents);

    return {
      slug,
      title: data.title,
      date: data.date,
      author: data.author,
      category: data.category,
      excerpt: data.excerpt,
      coverColor: data.coverColor || "#1B3A6B",
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(
  slug: string,
  lang: Lang = "de"
): Promise<BlogPost | null> {
  // Try requested language first, then fall back to English
  const candidates = [
    path.join(postsDirectory, `${slug}.${lang}.md`),
    path.join(postsDirectory, `${slug}.en.md`),
    path.join(postsDirectory, `${slug}.md`),
  ];

  const fullPath = candidates.find((p) => fs.existsSync(p));
  if (!fullPath) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const processedContent = await remark().use(remarkHtml).process(content);
  const htmlContent = processedContent.toString();

  return {
    slug,
    title: data.title,
    date: data.date,
    author: data.author,
    category: data.category,
    excerpt: data.excerpt,
    coverColor: data.coverColor || "#1B3A6B",
    content: htmlContent,
  };
}

export function getAllCategories(lang: Lang = "de"): string[] {
  const posts = getAllPosts(lang);
  const cats = new Set(posts.map((p) => p.category));
  return Array.from(cats);
}

/** Returns slugs for static params — use English as canonical set */
export function getAllSlugs(): string[] {
  const allFiles = fs.readdirSync(postsDirectory);
  const slugs = new Set<string>();
  for (const f of allFiles) {
    if (f.endsWith(".md")) slugs.add(baseSlug(f));
  }
  return Array.from(slugs);
}
