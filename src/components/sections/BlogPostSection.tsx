'use client';

import React from 'react';
import Link from 'next/link';
import { FaXTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa6';
import BlogSidebarRelated from '@/components/blog/BlogSidebarRelated';
import PortableTextRenderer from '@/components/blog/PortableTextRenderer';
import TableOfContents from '@/components/blog/TableOfContents';
import { notFound } from 'next/navigation';
import { SanityPost, SanityCategory } from '@/sanity/types';
import { SITE_CONFIG } from '@/lib/seo-config';

import BlogAuthorInfo from '@/components/blog/BlogAuthorInfo';

interface BlogPostSectionProps {
    post: SanityPost;
    relatedPosts: SanityPost[];
    categories: SanityCategory[];
    latestPosts: SanityPost[];
}

export const BlogPostSection: React.FC<BlogPostSectionProps> = ({ post, relatedPosts, categories, latestPosts }) => {
    if (!post) {
        notFound();
    }

    // Removed old scroll effect as it's handled in TableOfContents component now

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8">
                {/* Left Sidebar - Table of Contents (Desktop) */}
                <aside className="hidden lg:block lg:col-span-3">
                    <div className="sticky top-24">
                        <TableOfContents content={post.content} />
                    </div>
                </aside>

                {/* Main Content */}
                <main className="lg:col-span-6 min-w-0">
                    {/* Mobile Table of Contents */}
                    <div className="block lg:hidden">
                        <TableOfContents content={post.content} isMobile={true} />
                    </div>

                    {/* Render Portable Text Content */}
                    {post.content && (
                        <article className="prose prose-lg max-w-none">
                            <PortableTextRenderer value={post.content} />
                        </article>
                    )}

                    {/* Tags Section */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="mt-8 mb-8">
                            <h3 className="text-xl font-bold mb-3 text-slate-700">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm font-semibold hover:bg-sky-200 transition-colors duration-200"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Mobile Author Info */}
                    {post.author && (
                        <BlogAuthorInfo
                            author={post.author}
                            publishDate={post.publishDate}
                            readTime={post.readTime}
                            className="flex sm:hidden mb-8 mt-8 border-t border-slate-200 pt-6"
                        />
                    )}

                    {/* Share Section */}
                    <div className="border-t border-slate-200 pt-6 mt-8">
                        <h3 className="text-lg sm:text-xl font-bold mb-4 text-slate-700">Share this article</h3>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                            <Link
                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`${SITE_CONFIG.url}/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors duration-200 text-sm sm:text-base"
                            >
                                <FaXTwitter className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                                <span className="font-semibold">Twitter</span>
                            </Link>
                            <Link
                                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE_CONFIG.url}/blog/${post.slug}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors duration-200 text-sm sm:text-base"
                            >
                                <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                                <span className="font-semibold">LinkedIn</span>
                            </Link>
                            <Link
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_CONFIG.url}/blog/${post.slug}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors duration-200 text-sm sm:text-base"
                            >
                                <FaFacebook className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                                <span className="font-semibold">Facebook</span>
                            </Link>
                        </div>
                    </div>
                </main>

                {/* Right Sidebar - Related Posts */}
                <aside className="lg:col-span-3">
                    <div className="sticky top-24">
                        <BlogSidebarRelated
                            relatedPosts={relatedPosts}
                            categories={categories}
                            latestPosts={latestPosts}
                        />
                    </div>
                </aside>
            </div>
        </section>
    );
};
