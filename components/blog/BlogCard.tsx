import Link from "next/link";
import { Calendar, User } from "lucide-react";
import { BlogPost } from "@/lib/blog";

export default function BlogCard({ post, dateLocale = "de-DE" }: { post: BlogPost; dateLocale?: string }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-brutal group flex flex-col bg-white overflow-hidden"
    >
      {/* Cover banner — bold letter, no blur */}
      <div
        className="h-36 flex items-end p-4 border-b-2 border-black relative overflow-hidden"
        style={{ backgroundColor: post.coverColor }}
      >
        <span className="text-[8rem] font-black leading-none text-black/10 absolute -bottom-4 -right-2 select-none">
          {post.category.charAt(0)}
        </span>
        {/* Category tag */}
        <span className="relative z-10 label-brutal border-black bg-black text-white text-[10px]">
          {post.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-sm font-black text-[#0D0D0D] mb-3 leading-snug group-hover:text-[#1B3A6B] transition-colors line-clamp-2 uppercase tracking-tight">
          {post.title}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-3 border-t-2 border-black">
          <span className="flex items-center gap-1 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <User className="w-3 h-3" />
            {post.author}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <Calendar className="w-3 h-3" />
            {new Date(post.date).toLocaleDateString(dateLocale, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>
    </Link>
  );
}
