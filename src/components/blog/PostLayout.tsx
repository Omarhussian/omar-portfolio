"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ShareToLinkedIn from "./ShareToLinkedIn";
import Newsletter from "./Newsletter";
import { PostMetadata } from "@/types/blog";

interface PostLayoutProps {
  post: PostMetadata;
  children: ReactNode;
}

export default function PostLayout({ post, children }: PostLayoutProps) {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Category color mapping
  const categoryColors: Record<string, string> = {
    Fintech: "text-[#2457E6]",
    Travel: "text-blue-400",
    AI: "text-[#2457E6]",
    Architecture: "text-[#2457E6]",
    Leadership: "text-[#2457E6]",
    Engineering: "text-[#2457E6]",
  };

  const categoryColor = categoryColors[post.category] || "text-[#2457E6]";

  return (
    <div className="min-h-screen bg-[#F2F0E8]">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-[#FAF9F4] to-[#F2F0E8] border-b border-[#CBC8BC]">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#686860] hover:text-[#171816] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Blog</span>
            </Link>
          </motion.div>

          {/* Category badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span
              className={`inline-block text-xs font-medium tracking-wider uppercase ${categoryColor} bg-[#E7E4DA] px-3 py-1.5 rounded-full mb-6`}
            >
              {post.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#171816] mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-[#686860] mb-8 leading-relaxed"
          >
            {post.description}
          </motion.p>

          {/* Meta info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 text-sm text-[#74736B]"
          >
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formattedDate}</span>
            </div>
            {post.readTime && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            )}
          </motion.div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-2 mt-6"
            >
              {post.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium bg-[#E7E4DA] text-[#686860] rounded-full border border-[#B7B3A7]"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="prose prose-invert prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-[#171816] prose-headings:tracking-tight
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-[#CBC8BC]
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
            prose-p:text-[#3E3F39] prose-p:leading-relaxed prose-p:mb-6
            prose-a:text-[#2457E6] prose-a:no-underline hover:prose-a:text-[#2457E6] hover:prose-a:underline
            prose-strong:text-[#171816] prose-strong:font-semibold
            prose-code:text-[#2457E6] prose-code:bg-[#E7E4DA] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-[''] prose-code:after:content-['']
            prose-pre:bg-[#FAF9F4] prose-pre:border prose-pre:border-[#CBC8BC] prose-pre:rounded-xl prose-pre:shadow-xl
            prose-ul:text-[#3E3F39] prose-ul:my-6
            prose-ol:text-[#3E3F39] prose-ol:my-6
            prose-li:my-2
            prose-blockquote:border-l-4 prose-blockquote:border-[#2457E6] prose-blockquote:bg-[#FAF9F4] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
            prose-img:rounded-xl prose-img:border prose-img:border-[#CBC8BC]"
        >
          {children}
        </motion.div>

        {/* Share section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-[#CBC8BC]"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#171816] mb-1">Found this helpful?</h3>
              <p className="text-sm text-[#686860]">Share it with your network</p>
            </div>
            <ShareToLinkedIn
              url={`${process.env.NEXT_PUBLIC_URL || "https://omarhussain.vercel.app"}/blog/${post.slug}`}
              title={post.title}
            />
          </div>
        </motion.div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-16"
        >
          <Newsletter />
        </motion.div>
      </article>
    </div>
  );
}
