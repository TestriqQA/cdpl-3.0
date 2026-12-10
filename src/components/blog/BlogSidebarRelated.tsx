"use client";

import { TrendingUp, FolderOpen, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";
import { useFormErrorReset } from '@/hooks/useFormErrorReset';
import { SanityPost, SanityCategory } from "@/sanity/types";

interface BlogSidebarRelatedProps {
  relatedPosts: SanityPost[];
  categories: SanityCategory[];
  latestPosts: SanityPost[];
}

const BlogSidebarRelated = ({ relatedPosts, categories, latestPosts }: BlogSidebarRelatedProps) => {
  // Categories are passed with counts if available (from CATEGORIES_WITH_COUNTS_QUERY)
  // Or we can just display them. If 'count' is available in SanityCategory (we need to check query)
  // CATEGORIES_WITH_COUNTS_QUERY returns { ..., count }

  // Tags from latest posts
  const popularTags = latestPosts
    .flatMap(post => post.tags || [])
    .reduce((acc: Record<string, number>, tag) => {
      if (tag) acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {});

  const topTags = Object.entries(popularTags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag]) => tag);


  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useFormErrorReset(formRef, [
    () => setError("")
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email address is required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Simulate API call
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <aside className="space-y-6">
      {/* Related Posts Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-sky-50 rounded-xl p-5 shadow-sm border border-indigo-100">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-bold text-slate-900">Related Posts</h3>
        </div>

        {relatedPosts.length > 0 ? (
          <div className="space-y-4">
            {relatedPosts.map((post, index) => (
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
                      {post.readTime && <span className="text-indigo-600 font-semibold">{post.readTime}</span>}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-600">No related posts found.</p>
        )}
      </div>

      {/* Categories Section */}
      <div className="bg-gradient-to-br from-violet-50 to-rose-50 rounded-xl p-5 shadow-sm border border-violet-100">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-violet-600" />
            <h3 className="text-lg font-bold text-slate-900">Categories</h3>
          </div>
        </div>
        <div className="space-y-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/blog/category/${category.slug}`}
              className="group flex items-center justify-between p-3 bg-white hover:bg-violet-50 rounded-lg transition-all duration-200 border border-transparent hover:border-violet-200"
            >
              <span className="text-sm font-semibold text-slate-700 group-hover:text-violet-700 transition-colors">
                {category.name}
              </span>
              {(category as any).count !== undefined && (
                <span className="px-2.5 py-1 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full">
                  {(category as any).count}
                </span>
              )}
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
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 shadow-sm border border-orange-100">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-brand" />
          <h3 className="text-lg font-bold text-slate-900">Newsletter</h3>
        </div>

        {isSubscribed ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
            <h4 className="text-slate-900 font-bold mb-1">Subscribed!</h4>
            <p className="text-sm text-slate-600">
              Thank you for subscribing to our newsletter.
            </p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-700 mb-4 leading-relaxed">
              Get the latest articles and insights delivered directly to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3" ref={formRef}>
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your email"
                  className={`w-full px-4 py-2.5 bg-white border-2 rounded-lg text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all ${error
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-orange-200 focus:border-orange-500 focus:ring-orange-200'
                    }`}
                />
                {error && <p className="text-xs text-rose-500 mt-1 ml-1">{error}</p>}
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-brand hover:to-amber-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm cursor-pointer"
              >
                Subscribe Now
              </button>
            </form>
            <p className="text-xs text-slate-600 mt-3 text-center">
              No spam. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>

      {/* Popular Tags */}
      <div className="bg-gradient-to-br from-sky-50 to-emerald-50 rounded-xl p-5 shadow-sm border border-sky-100">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {topTags.length > 0 ? (
            topTags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/search?q=${tag.toLowerCase()}`}
                className="px-3 py-1.5 bg-white hover:bg-sky-100 text-slate-700 hover:text-sky-700 text-xs font-semibold rounded-full border border-sky-200 hover:border-sky-300 transition-all duration-200"
              >
                #{tag}
              </Link>
            ))
          ) : (
            <p className="text-sm text-slate-600">No tags available.</p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default BlogSidebarRelated;

