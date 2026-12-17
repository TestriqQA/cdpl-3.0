"use client";

import { useState } from "react";
import { Calendar, Clock, ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SanityPost } from "@/sanity/types";

interface BlogArticleListProps {
  posts: SanityPost[];
}

const BlogArticleList: React.FC<BlogArticleListProps> = ({ posts = [] }) => {
  const [visibleArticles, setVisibleArticles] = useState(6);

  const loadMoreArticles = () => {
    setVisibleArticles((prev) => prev + 3);
  };

  // Category-based fallback images
  const getFallbackImage = (categoryId: string) => {
    const fallbacks: Record<string, string> = {
      'software-testing': '/images/blog/fallback/software-testing.webp',
      'data-science': '/images/blog/fallback/data-science.webp',
      'ai-ml': '/images/blog/fallback/ai-ml.webp',
      'web-development': '/images/blog/fallback/web-development.webp',
      'devops': '/images/blog/fallback/devops.webp',
    };
    return fallbacks[categoryId] || '/images/blog/fallback/default.webp';
  };

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 text-lg">No articles found.</p>
      </div>
    )
  }

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Content - Article List */}
          <div className="lg:col-span-2">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Latest Articles
              </h2>
              <Link
                href="/blog/all-posts"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all duration-200"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Article Cards */}
            <div className="space-y-6">
              {posts.slice(0, visibleArticles).map((post) => {
                // Sanity data comes with expanded objects
                const category = post.category;
                const author = post.author;

                // Fallback for missing data
                if (!category) return null;

                // Format date
                const formattedDate = new Date(post.publishDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                });

                return (
                  <article
                    key={post._id || post.slug}
                    className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100"
                  >
                    <div className="md:flex">
                      {/* Article Image */}
                      <div className="md:w-80 md:flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-indigo-50 to-sky-50">
                        <div className="relative w-full h-48 md:h-full md:min-h-[240px]">
                          {post.featuredImage ? (
                            <Image
                              src={post.featuredImage}
                              alt={post.title}
                              fill
                              className="group-hover:scale-105 transition-transform duration-500 object-cover"
                              sizes="(max-width: 768px) calc(100vw - 2rem), 320px"
                              quality={60}
                            />
                          ) : (
                            <Image
                              src={getFallbackImage(category.slug)}
                              alt={post.title}
                              fill
                              className=""
                              sizes="(max-width: 768px) 100vw, 320px"
                            />
                          )}
                        </div>
                      </div>

                      {/* Article Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        {/* Category Badge */}
                        <span
                          className={`inline-block w-fit px-3 py-1 ${category.color?.bg || 'bg-slate-100'} ${category.color?.text || 'text-slate-800'} text-xs font-semibold rounded-full mb-3`}
                        >
                          {category.name}
                        </span>

                        {/* Title */}
                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300 line-clamp-2">
                            {post.title}
                          </h3>
                        </Link>

                        {/* Description/Excerpt */}
                        <p className="text-slate-700 mb-4 text-base leading-relaxed line-clamp-2 flex-grow">
                          {post.excerpt}
                        </p>

                        {/* Meta Information */}
                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-4 border-t border-slate-100">
                          {author && author.name && (
                            <div className="flex items-center gap-1.5">
                              {author.avatar ? (
                                <Image src={author.avatar} alt={author.name} width={24} height={24} className="rounded-full" />
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center text-white font-semibold text-xs">
                                  {author.name.charAt(0)}
                                </div>
                              )}
                              <span className="font-semibold text-slate-700">{author.name}</span>
                            </div>
                          )}
                          {post.publishDate && (
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                              <span>{formattedDate}</span>
                            </div>
                          )}
                          {post.readTime && (
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-indigo-600" />
                              <span>{post.readTime}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Load More Button */}
            {visibleArticles < posts.length && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={loadMoreArticles}
                  className="group bg-gradient-to-r from-indigo-600 to-sky-600 text-white cursor-pointer px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                >
                  Load More Articles
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            )}

            {/* View All Link - Mobile */}
            <div className="flex sm:hidden justify-center mt-8">
              <Link
                href="/blog/all-posts"
                className="flex items-center gap-2 px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all duration-200"
              >
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogArticleList;
