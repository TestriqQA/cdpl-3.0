"use client";

import { TrendingUp, FolderOpen, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SanityPost } from "@/sanity/types";

interface CategoryWithCount {
  name: string;
  slug: string;
  count: number;
}

interface BlogSidebarCategoryProps {
  categoryId?: string; // Optional now
  categoryName: string;
  categoryPosts: SanityPost[];
  categories: CategoryWithCount[];
}

const BlogSidebarCategory = ({ categoryName, categoryPosts, categories }: BlogSidebarCategoryProps) => {
  // Use passed categories which already have counts
  const categoriesWithCounts = categories;

  return (
    <aside className="space-y-6">
      {/* Latest Posts from Current Category */}
      <div className="bg-gradient-to-br from-indigo-50 to-sky-50 rounded-xl p-6 shadow-sm border border-indigo-100">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-bold text-slate-900">Latest in {categoryName}</h3>
        </div>

        {categoryPosts.length > 0 ? (
          <div className="space-y-4">
            {categoryPosts.map((post, index) => (
              <Link
                key={post._id}
                href={`/blog/${post.slug}`}
                className="group block"
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-md">
                    {index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2 leading-snug">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-600">
                      <span className="px-2 py-0.5 bg-white rounded-full font-semibold">
                        {post.category?.name}
                      </span>
                      <span className="text-indigo-600 font-semibold">{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-600">No posts found in this category.</p>
        )}
      </div>

      {/* Categories Section - FIXED: No scroll, full height */}
      <div className="bg-gradient-to-br from-violet-50 to-rose-50 rounded-xl p-6 shadow-sm border border-violet-100">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-violet-600" />
            <h3 className="text-lg font-bold text-slate-900">Categories</h3>
          </div>
        </div>
        {/* REMOVED: max-h-80 overflow-y-auto - Now shows all categories without scroll */}
        <div className="space-y-2">
          {categoriesWithCounts.map((category) => (
            <Link
              key={category.slug}
              href={`/blog/category/${category.slug}`}
              className={`group flex items-center justify-between p-3 bg-white hover:bg-violet-50 rounded-lg transition-all duration-200 border ${category.name === categoryName
                ? 'border-violet-400 bg-violet-50'
                : 'border-transparent hover:border-violet-200'
                }`}
            >
              <span className={`text-sm font-semibold transition-colors ${category.name === categoryName
                ? 'text-violet-700 font-bold'
                : 'text-slate-700 group-hover:text-violet-700'
                }`}>
                {category.name}
              </span>
              <span className="px-2.5 py-1 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full">
                {category.count}
              </span>
            </Link>
          ))}
        </div>

        {/* View All Categories Link */}
        <div className="mt-4 pt-4 border-t border-violet-200">
          <Link
            href="/blog/categories"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-gradient-to-r from-violet-600 to-rose-600 hover:from-violet-700 hover:to-rose-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Newsletter Section */}
      {/* <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 shadow-sm border border-orange-100">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-brand" />
          <h3 className="text-lg font-bold text-slate-900">Newsletter</h3>
        </div>
        <p className="text-sm text-slate-700 mb-4 leading-relaxed">
          Get the latest articles and insights delivered directly to your inbox.
        </p>
        <form className="space-y-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2.5 bg-white border-2 border-orange-200 rounded-lg text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
          />
          <button
            type="submit"
            className="cursor-pointer w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-brand hover:to-amber-600  text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm"
          >
            Subscribe Now
          </button>
        </form>
        <p className="text-xs text-slate-600 mt-3 text-center">
          No spam. Unsubscribe anytime.
        </p>
      </div> */}

      {/* Popular Tags */}
      <div className="bg-gradient-to-br from-sky-50 to-emerald-50 rounded-xl p-6 shadow-sm border border-sky-100">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {['React', 'JavaScript', 'TypeScript', 'Next.js', 'AI', 'Web Dev', 'CSS', 'Node.js', 'Python', 'DevOps'].map((tag) => (
            <Link
              key={tag}
              href={`/blog/search?q=${tag.toLowerCase()}`}
              className="px-3 py-1.5 bg-white hover:bg-sky-100 text-slate-700 hover:text-sky-700 text-xs font-semibold rounded-full border border-sky-200 hover:border-sky-300 transition-all duration-200"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default BlogSidebarCategory;

