"use client";

import { motion } from "framer-motion";
import { Landmark, Plane, Shield, Cuboid, Car, LucideIcon } from "lucide-react";

interface Project {
  title: string;
  category: string;
  description: string;
  highlights?: string[];
  tech: string[];
  icon: LucideIcon;
  gradient: string;
  iconColor: string;
  badge?: string;
}

const projects: Project[] = [
  {
    title: "FabMisr, NBE & EG-Bank",
    category: "Fintech",
    description:
      "Content-rich banking platforms on Sitecore JSS, React, and Next.js. Customer-facing flows with strict security, i18n, and accessibility for high-traffic financial products.",
    highlights: [
      "Secure transaction UIs and banking features for FabMisr, NBE, and EG-Bank",
      "Sitecore JSS headless architecture with component-driven delivery",
      "WCAG-ready interfaces with i18n support across high-traffic clients",
    ],
    tech: ["Sitecore JSS", "React", "Next.js", "TypeScript"],
    icon: Landmark,
    gradient: "from-[#DDE5FA] to-[#FAF9F4]",
    iconColor: "text-[#2457E6]",
  },
  {
    title: "Hertz",
    category: "Travel",
    description:
      "Architected UI primitives and a scalable component library for a high-traffic booking platform, with component-driven development for performance and reuse.",
    tech: ["Sitecore JSS", "React", "TypeScript"],
    icon: Car,
    gradient: "from-[#DDE5FA] to-[#FAF9F4]",
    iconColor: "text-[#2457E6]",
  },
  {
    title: "Aegean Airlines",
    category: "Travel",
    description:
      "Multilingual booking modules on Sitecore JSS Headless. Built for scale and recognized at Ermis and the European Design Awards.",
    tech: ["Sitecore JSS", "React", "i18n"],
    icon: Plane,
    gradient: "from-[#FAF9F4] to-[#F2F0E8]",
    iconColor: "text-[#2457E6]",
  },
  {
    title: "Vault (In Development)",
    category: "3D Immersive E-commerce",
    description:
      "A high-fidelity shopping engine with React Three Fiber, focused on WebGL performance inside a Next.js product flow.",
    tech: ["Next.js", "R3F", "Cannon.js", "GLSL"],
    icon: Cuboid,
    gradient: "from-[#DDE5FA] to-[#FAF9F4]",
    iconColor: "text-[#2457E6]",
    badge: "Case Study Coming Soon",
  },
  {
    title: "ParmaX & OSINT",
    category: "AI & Security",
    description:
      "Dashboards for security analysis with object detection, audio and video review, and real-time intelligence gathering.",
    tech: ["React", "AI Integration", "WebSocket"],
    icon: Shield,
    gradient: "from-[#2457E6] to-[#173FAA]",
    iconColor: "text-[#2457E6]",
  },
];

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const IconComponent = project.icon;
  const isCobalt = project.gradient.includes("#2457E6");

  return (
    <div
      className={`comic-panel relative overflow-hidden ${
        featured ? "p-6 md:p-8" : "p-6 h-full"
      } bg-gradient-to-br ${project.gradient}`}
    >
      <div
        className={`absolute inset-0 ${
          isCobalt
            ? "bg-gradient-to-br from-[#2457E6]/92 to-[#173FAA]/90"
            : "bg-gradient-to-br from-[#FAF9F4]/95 to-[#F2F0E8]/90"
        }`}
      />
      <div className="comic-halftone absolute -right-8 -top-8 h-28 w-28 opacity-30" />

      <div
        className={`relative z-10 ${
          featured
            ? "grid gap-8 md:grid-cols-[1fr_1.618fr] md:gap-12 md:items-start"
            : "flex h-full flex-col"
        }`}
      >
        <div>
          <div className="mb-4 flex items-start justify-between">
            <div
              className={`flex size-12 shrink-0 items-center justify-center border-2 border-[#171816] ${
                isCobalt
                  ? "bg-[#FAF9F4] text-[#2457E6]"
                  : `bg-[#DDE5FA] ${project.iconColor}`
              }`}
            >
              <IconComponent className="size-5" />
            </div>
            <span
              className={`font-mono text-[10px] font-bold tracking-[0.18em] border-b-2 pb-1 ${
                isCobalt
                  ? "text-[#DDE5FA] border-[#FAF9F4]"
                  : "text-[#173FAA] border-[#2457E6]"
              }`}
            >
              CASE FILE {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <span
            className={`mb-2 block text-xs font-medium uppercase tracking-wider ${
              isCobalt ? "text-[#DDE5FA]/80" : "text-[#74736B]"
            }`}
          >
            {project.category}
          </span>
          <h3
            className={`${featured ? "text-[1.272rem] md:text-[1.618rem]" : "text-xl"} font-bold mb-3 ${
              isCobalt ? "text-[#FAF9F4]" : "text-[#171816]"
            }`}
          >
            {project.title}
          </h3>

          {!featured && (
            <>
              <p
                className={`text-sm leading-[1.618] mb-4 ${
                  isCobalt ? "text-[#DDE5FA]" : "text-[#686860]"
                }`}
              >
                {project.description}
              </p>
              {project.badge && (
                <div className="mb-4">
                  <span className="px-3 py-1 text-xs font-bold uppercase bg-[#DDE5FA] text-[#173FAA] border border-[#2457E6]">
                    {project.badge}
                  </span>
                </div>
              )}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className={`px-3 py-1 text-xs font-medium border ${
                      isCobalt
                        ? "bg-[#171816]/20 text-[#FAF9F4] border-[#FAF9F4]/35"
                        : "bg-[#FAF9F4] text-[#3E3F39] border-[#171816]/25"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {featured && (
          <div>
            <p className="text-[1rem] leading-[1.618] text-[#686860] mb-6">
              {project.description}
            </p>
            {project.highlights && (
              <ul className="mb-6 space-y-3">
                {project.highlights.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-[10px] font-bold tracking-widest text-[#173FAA]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-snug text-[#3E3F39]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium bg-[#FAF9F4] text-[#3E3F39] border border-[#171816]/25"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BentoGrid() {
  return (
    <section className="py-32 px-6 bg-[#F2F0E8]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="comic-caption mb-4">Selected Work / Featured Projects</h2>
          <p className="text-xl text-[#686860]">
            A showcase of impactful work across industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <ProjectCard project={projects[0]} index={0} featured />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <ProjectCard project={projects[1]} index={1} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <ProjectCard project={projects[2]} index={2} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <ProjectCard project={projects[3]} index={3} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <ProjectCard project={projects[4]} index={4} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
