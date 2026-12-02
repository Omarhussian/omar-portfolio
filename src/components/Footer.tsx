"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-6 bg-[#171816] border-t-8 border-[#2457E6] text-[#FAF9F4] overflow-hidden">
      <div className="comic-halftone absolute -right-12 -top-12 h-48 w-48 opacity-20" />
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
        <div className="text-center md:text-left">
          <div className="inline-block bg-[#2457E6] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white mb-4">Colophon</div>
          <h3 className="text-2xl font-black uppercase text-[#FAF9F4] mb-2">Omar Hussain</h3>
          <p className="text-[#CBC8BC] text-sm">
            Senior Front-End Engineer • Cairo, Egypt
          </p>
          <nav className="flex gap-6 mt-4 justify-center md:justify-start">
            <Link href="/?view=about" className="text-sm text-[#CBC8BC] hover:text-white transition-colors">
              About
            </Link>
            <Link href="/blog" className="text-sm text-[#CBC8BC] hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/?view=banks" className="text-sm text-[#CBC8BC] hover:text-white transition-colors">
              Projects
            </Link>
          </nav>
        </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/Omarhussian"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 border-2 border-[#FAF9F4] bg-[#2457E6] text-white shadow-[3px_3px_0_#FAF9F4] hover:-translate-y-0.5 transition-transform"
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/alhussain23/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 border-2 border-[#FAF9F4] bg-[#2457E6] text-white shadow-[3px_3px_0_#FAF9F4] hover:-translate-y-0.5 transition-transform"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="mailto:omarh3795@gmail.com"
              whileHover={{ scale: 1.1, y: -2 }}
              className="p-3 border-2 border-[#FAF9F4] bg-[#2457E6] text-white shadow-[3px_3px_0_#FAF9F4] hover:-translate-y-0.5 transition-transform"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-[#686860] text-center"
        >
          <p className="text-[#CBC8BC] text-sm">
            © {currentYear} Omar Hussain. Crafted with precision.
          </p>
          <p className="text-[#858279] text-xs mt-2 font-mono">
            {"// ↑↑↓↓←→←→BA"}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
