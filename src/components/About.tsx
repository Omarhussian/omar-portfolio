"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-32 px-6 bg-[#F2F0E8]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="comic-caption mb-8">Narration / About</div>
          <div className="comic-panel relative bg-[#FAF9F4] p-7 md:p-12 overflow-hidden">
          <div className="comic-halftone absolute -bottom-10 -right-10 h-40 w-40 opacity-20" />
          <p className="relative z-10 text-[1rem] leading-[1.618] text-[#272824] font-light md:text-[1.272rem]">
            I am a Senior Engineer with a deep focus on{" "}
            <span className="text-[#171816] font-medium">engineering impact</span> and shipping{" "}
            <span className="text-[#171816] font-medium">high-performance</span>,{" "}
            <span className="text-[#171816] font-medium">secure</span> interfaces that drive measurable
            business outcomes. Currently at{" "}
            <span className="text-[#2457E6]">Adree</span>, I build cross-platform mobile products.
            Previously at Significa, I led front-end architecture for high-profile clients like{" "}
            <span className="text-[#171816] font-medium">Hertz</span> and{" "}
            <span className="text-[#171816] font-medium">Aegean</span>, and engineered secure banking
            experiences for{" "}
            <span className="text-[#171816] font-medium">FabMisr</span> and{" "}
            <span className="text-[#171816] font-medium">NBE</span>. I’m a{" "}
            <span className="text-[#171816] font-medium">remote-first advocate</span> with an{" "}
            <span className="text-[#171816] font-medium">engineering leadership</span> mindset and aligning
            product, design, and delivery while raising quality bars across performance, reliability,
            and security.
          </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
