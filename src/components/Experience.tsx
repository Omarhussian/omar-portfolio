"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Senior Front-End Engineer",
    company: "Adree",
    period: "Sep 2025 - Present",
    focus:
      "Building cross-platform iOS and Android apps with React Native and TypeScript. Leading frontend feature delivery and API integration for key products, including the KACCC platform, while optimizing performance, runtime efficiency, and component reusability across releases.",
    current: true,
  },
  {
    title: "Senior Front-End Engineer",
    company: "Significa",
    period: "Apr 2024 - Sep 2025",
    focus:
      "Architecting mission-critical booking systems for high-traffic travel platforms (Hertz, Aegean) and engineering secure financial interfaces serving millions of users (FabMisr, NBE). Optimized Core Web Vitals resulting in improved conversion rates, while leading front-end security implementation using DexGuard protocols.",
    current: false,
  },
  {
    title: "Senior Front-End Engineer",
    company: "E-Vastel",
    period: "Jun 2023 - Mar 2024",
    focus:
      "Delivered reusable UI foundations and integrated AI-powered capabilities, accelerating product iteration while improving maintainability, accessibility, and performance across teams.",
    current: false,
  },
  {
    title: "Senior Front-End / Mobile Developer",
    company: "IT-Fusion",
    period: "Mar 2022 - Jun 2023",
    focus:
      "Built cross-platform experiences for Fintech and healthcare products, focusing on performance, reliability, and UX clarity in complex user journeys.",
    current: false,
  },
  {
    title: "Junior Front-End Developer",
    company: "Guardianslabs",
    period: "May 2020 - Mar 2022",
    focus:
      "Shipped data-informed UX improvements and production SPAs with JWT auth, strengthening product quality through consistent delivery and iterative enhancement.",
    current: false,
  },
];

export default function Experience() {
  return (
    <section className="py-32 px-6 bg-[#FAF9F4]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="comic-caption mb-16"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#2457E6] via-[#CBC8BC] to-[#CBC8BC]" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-20"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 border-2 ${
                    exp.current
                      ? "bg-[#2457E6] border-[#171816] shadow-[2px_2px_0_#171816]"
                      : "bg-[#E7E4DA] border-[#B7B3A7]"
                  }`}
                />

                <div className="group border-2 border-[#171816] bg-[#F2F0E8] p-5 shadow-[4px_4px_0_#CBC8BC] md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h3 className="text-xl font-semibold text-[#171816] group-hover:text-[#2457E6] transition-colors">
                      {exp.title}
                    </h3>
                    {exp.current && (
                      <span className="inline-flex items-center px-2 py-0.5 text-xs font-bold uppercase bg-[#DDE5FA] text-[#173FAA] border border-[#2457E6] w-fit">
                        Current
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-[#686860] mb-3">
                    <Briefcase className="w-4 h-4" />
                    <span className="font-medium">{exp.company}</span>
                    <span className="text-[#858279]">•</span>
                    <span className="text-[#74736B] text-sm">{exp.period}</span>
                  </div>
                  
                  <p className="text-[#686860] leading-relaxed">{exp.focus}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
