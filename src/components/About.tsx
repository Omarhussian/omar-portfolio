"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-32 px-6 bg-zinc-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-sm font-medium tracking-widest uppercase text-zinc-500 mb-8">
            About
          </h2>
          <p className="text-2xl md:text-3xl lg:text-4xl text-zinc-200 leading-relaxed font-light">
            I am a Senior Engineer with a deep focus on{" "}
            <span className="text-white font-medium">engineering impact</span> and shipping{" "}
            <span className="text-white font-medium">high-performance</span>,{" "}
            <span className="text-white font-medium">secure</span> interfaces that drive measurable
            business outcomes. Currently at{" "}
            <span className="text-purple-400">Significa</span>, I lead front-end architecture
            for high-profile clients like{" "}
            <span className="text-white font-medium">Hertz</span> and{" "}
            <span className="text-white font-medium">Aegean</span>, and I engineer secure banking
            experiences for{" "}
            <span className="text-white font-medium">FabMisr</span> and{" "}
            <span className="text-white font-medium">NBE</span>. I’m a{" "}
            <span className="text-white font-medium">remote-first advocate</span> with an{" "}
            <span className="text-white font-medium">engineering leadership</span> mindset and aligning
            product, design, and delivery while raising quality bars across performance, reliability,
            and security.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
