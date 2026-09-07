"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogCard from "./BlogCard";
import { PostMetadata } from "@/types/blog";

interface LatestArticlesProps {
  posts: PostMetadata[];
}

export default function LatestArticles({ posts }: LatestArticlesProps) {
  // Take first 3 posts
  const latestPosts = posts.slice(0, 3);

  if (latestPosts.length === 0) {
    return null;
  }

  return (
    <section className="py-32 px-6 bg-[#F2F0E8]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="comic-caption mb-4">Reading Room / Latest Insights</h2>
              <p className="text-xl text-[#686860]">
                Thoughts on building secure, scalable systems
              </p>
            </div>
            <Link
              href="/blog"
              className="group flex items-center gap-2 border-2 border-[#171816] bg-[#FAF9F4] px-4 py-2 text-sm font-bold uppercase text-[#173FAA] shadow-[3px_3px_0_#171816] transition-transform hover:-translate-y-0.5"
            >
              <span>View all articles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
