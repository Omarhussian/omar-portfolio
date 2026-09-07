"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import { PostMetadata } from "@/types/blog";

interface BlogCardProps {
  post: PostMetadata;
  featured?: boolean;
}

const categoryColors: Record<string, { gradient: string; iconColor: string; hoverColor: string }> = {
  Fintech: {
    gradient: "from-[#2457E6] to-[#2457E6]",
    iconColor: "text-[#2457E6]",
    hoverColor: "hover:border-[#2457E6]",
  },
  Travel: {
    gradient: "from-blue-500/20 to-indigo-500/20",
    iconColor: "text-blue-400",
    hoverColor: "hover:border-blue-500/50",
  },
  AI: {
    gradient: "from-[#2457E6] to-[#2457E6]",
    iconColor: "text-[#2457E6]",
    hoverColor: "hover:border-[#2457E6]",
  },
  Architecture: {
    gradient: "from-[#2457E6] to-[#DDE5FA]",
    iconColor: "text-[#2457E6]",
    hoverColor: "hover:border-[#2457E6]",
  },
  Leadership: {
    gradient: "from-[#2457E6] to-[#DDE5FA]",
    iconColor: "text-[#2457E6]",
    hoverColor: "hover:border-[#2457E6]",
  },
  Engineering: {
    gradient: "from-[#2457E6] to-[#2457E6]",
    iconColor: "text-[#2457E6]",
    hoverColor: "hover:border-[#2457E6]",
  },
};

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const colors = categoryColors[post.category] || categoryColors.Engineering;
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <div
        className={`relative ${
          featured ? "p-8" : "p-6"
        } comic-panel h-full bg-gradient-to-br ${colors.gradient} transition-transform duration-300 hover:-translate-y-1 overflow-hidden`}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FAF9F4]/95 to-[#F2F0E8]/90" />
        <div className="comic-halftone absolute -right-8 -top-8 h-28 w-28 opacity-25" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <span
              className={`text-xs font-bold tracking-wider uppercase ${colors.iconColor} bg-[#DDE5FA] border border-[#2457E6] px-3 py-1.5`}
            >
              {post.category}
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider text-[#173FAA]">
              READ <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Title */}
          <h3
            className={`${
              featured ? "text-2xl" : "text-xl"
            } font-bold text-[#171816] mb-3 group-hover:${colors.iconColor} transition-colors line-clamp-2`}
          >
            {post.title}
          </h3>

          {/* Description */}
          <p
            className={`text-[#686860] ${featured ? "text-base" : "text-sm"} leading-relaxed mb-4 ${
              featured ? "flex-grow line-clamp-4" : "line-clamp-3"
            }`}
          >
            {post.description}
          </p>

          {/* Footer meta */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#74736B]">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>
            {post.readTime && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium bg-[#FAF9F4] text-[#3E3F39] border border-[#171816]/25"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
