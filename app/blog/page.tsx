import { getAllPosts, getAllCategories } from "@/lib/blog";
import BlogClient from "@/components/blog/BlogClient";

export default function BlogPage() {
  const postsDe = getAllPosts("de");
  const postsEn = getAllPosts("en");
  const categoriesDe = getAllCategories("de");
  const categoriesEn = getAllCategories("en");

  return (
    <BlogClient
      postsDe={postsDe}
      postsEn={postsEn}
      categoriesDe={categoriesDe}
      categoriesEn={categoriesEn}
    />
  );
}
