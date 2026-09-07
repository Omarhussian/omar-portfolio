"use client";

import { useState } from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NewsletterProps {
  variant?: "default" | "compact";
}

export default function Newsletter({ variant = "default" }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("submitting");

    // Simulate API call (UI only for now)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setStatus("success");
    setEmail("");

    // Reset after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  const isCompact = variant === "compact";

  return (
    <div
      className={`relative ${
        isCompact ? "p-6" : "p-8 md:p-12"
      } comic-panel bg-[#FAF9F4] overflow-hidden`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(transparent_31px,rgba(203,200,188,.52)_32px)] bg-[length:100%_32px]" />
      <div className="comic-halftone absolute -right-10 -top-10 h-40 w-40 opacity-30" />
      <div className="absolute bottom-0 left-0 h-2 w-2/5 bg-[#2457E6]" />

      {/* Content */}
      <div className="relative z-10">
        <div className={`${isCompact ? "text-center" : "max-w-2xl mx-auto text-center"}`}>
          <div className="comic-caption mb-7">Dispatch No. 001</div>

          {/* Heading */}
          <h3 className={`${isCompact ? "text-xl" : "text-3xl md:text-5xl"} font-black uppercase tracking-[-0.04em] text-[#171816] mb-3`}>
            {isCompact ? "Stay Updated" : "Join the Newsletter"}
          </h3>
          <p className={`${isCompact ? "text-sm" : "text-base"} text-[#686860] mb-6`}>
            {isCompact
              ? "Get insights on building high-scale systems"
              : "Get weekly insights on building secure, high-scale systems for Fintech, AI, and beyond."}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#74736B]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={status !== "idle"}
                className="w-full pl-12 pr-4 py-3 bg-[#FAF9F4] border-2 border-[#171816] text-[#171816] placeholder:text-[#74736B] focus:outline-none focus:border-[#2457E6] focus:ring-2 focus:ring-[#2457E6]/20 transition-all disabled:opacity-50 shadow-[3px_3px_0_#CBC8BC]"
                required
              />
            </div>
            <motion.button
              type="submit"
              disabled={status !== "idle"}
              whileHover={status === "idle" ? { scale: 1.05 } : {}}
              whileTap={status === "idle" ? { scale: 0.95 } : {}}
              className="px-6 py-3 bg-[#2457E6] border-2 border-[#171816] text-white font-bold uppercase tracking-wide hover:bg-[#173FAA] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap shadow-[4px_4px_0_#171816] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_#171816]"
            >
              <AnimatePresence mode="wait">
                {status === "idle" && <span key="idle">Subscribe</span>}
                {status === "submitting" && (
                  <motion.span
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Subscribing...
                  </motion.span>
                )}
                {status === "success" && (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Subscribed!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>

          {/* Coming soon note */}
          {!isCompact && (
            <p className="text-xs text-[#858279] mt-4">
              Newsletter launching soon. Be among the first to get exclusive content!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
