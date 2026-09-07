"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#F2F0E8]">
      {/* Particle Background */}
      <HeroScene />
      <div className="comic-halftone absolute -left-12 top-16 h-40 w-40 opacity-20" />
      <div className="absolute right-5 top-5 border-2 border-[#171816] bg-[#FAF9F4] px-3 py-2 font-mono text-[10px] font-bold tracking-[0.16em] text-[#173FAA] shadow-[3px_3px_0_#171816] md:right-10 md:top-10">
        ISSUE 01 / 2026
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 text-center relative z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="comic-caption mb-7">
            Senior Front-End Engineer
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-[#171816] tracking-[-0.055em] mb-8 uppercase"
          style={{
            textShadow: "0 2px 0 rgba(255,255,255,.8)",
          }}
        >
          Omar Hussain
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-[#3E3F39] max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Bridging the gap between{" "}
          <span className="text-[#2457E6] font-medium">complex engineering</span> and{" "}
          <span className="text-[#2457E6] font-medium">fluid UI</span>. Specializing in{" "}
          <span className="text-[#171816] font-medium">High-Scale Fintech</span> and{" "}
          <span className="text-[#171816] font-medium">Immersive 3D Experiences</span>, with a focus
          on Engineering Leadership and remote-first delivery for global teams.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 text-sm pointer-events-auto"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#FAF9F4] border-2 border-[#171816] text-[#3E3F39] shadow-[3px_3px_0_#CBC8BC]"
          >
            <MapPin className="w-4 h-4 text-[#2457E6]" />
            <span>Cairo, Egypt</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#FAF9F4] border-2 border-[#171816] text-[#3E3F39] shadow-[3px_3px_0_#CBC8BC]"
          >
            <Calendar className="w-4 h-4 text-[#2457E6]" />
            <span>Since 2019</span>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-[#74736B] tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-[#B7B3A7] flex justify-center pt-2">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5], y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-[#2457E6] rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
