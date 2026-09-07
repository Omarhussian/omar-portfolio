"use client";

import { motion } from "framer-motion";
import { Landmark, Plane, Shield, Cuboid, LucideIcon } from "lucide-react";

interface Project {
  title: string;
  category: string;
  description: string;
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
      "Developed sophisticated financial UIs with secure transaction flows and complex data visualization.",
    tech: ["React", "TypeScript", "Redux", "DexGuard"],
    icon: Landmark,
    gradient: "from-[#2457E6] to-[#2457E6]",
    iconColor: "text-[#2457E6]",
  },
  {
    title: "Vault (In Development)",
    category: "3D Immersive E-commerce",
    description:
      "Building a high-fidelity shopping engine with React Three Fiber. Focused on bridging WebGL performance with seamless Next.js usability.",
    tech: ["Next.js", "R3F", "Cannon.js", "GLSL"],
    icon: Cuboid,
    gradient: "from-[#DDE5FA] to-[#FAF9F4]",
    iconColor: "text-[#2457E6]",
    badge: "Case Study Coming Soon",
  },
  {
    title: "Hertz & Aegean",
    category: "Travel",
    description:
      "Engineered robust front-end solutions for high-traffic booking engines, optimizing responsive design across all devices.",
    tech: ["Next.js", "Responsive Design", "Performance Optimization"],
    icon: Plane,
    gradient: "from-[#DDE5FA] to-[#FAF9F4]",
    iconColor: "text-[#2457E6]",
  },
  {
    title: "ParmaX & OSINT",
    category: "AI & Security",
    description:
      "Built advanced dashboards for security analysis, featuring Object Detection, Audio/Video analysis, and real-time intelligence gathering.",
    tech: ["React", "AI Integration", "WebSocket"],
    icon: Shield,
    gradient: "from-[#2457E6] to-[#2457E6]",
    iconColor: "text-[#2457E6]",
  },
];

function ProjectCard({
  project,
  index,
  isLarge = false,
}: {
  project: Project;
  index: number;
  isLarge?: boolean;
}) {
  const IconComponent = project.icon;

  return (
    <div
      className={`comic-panel relative ${isLarge ? "p-8" : "p-6"} bg-gradient-to-br ${project.gradient} overflow-hidden ${isLarge ? "h-full" : ""}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF9F4]/95 to-[#F2F0E8]/90" />
      <div className="comic-halftone absolute -right-8 -top-8 h-28 w-28 opacity-30" />

      <div className={`relative z-10 ${isLarge ? "h-full flex flex-col" : ""}`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`flex size-12 shrink-0 items-center justify-center bg-[#DDE5FA] border-2 border-[#171816] ${project.iconColor}`}>
            <IconComponent className="size-5" />
          </div>
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#173FAA] border-b-2 border-[#2457E6] pb-1">
            CASE FILE {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <span className="text-xs font-medium tracking-wider uppercase text-[#74736B] mb-2 block">
          {project.category}
        </span>
        <h3
          className={`${isLarge ? "text-2xl" : "text-xl"} font-bold text-[#171816] mb-3`}
        >
          {project.title}
        </h3>
        <p className={`text-[#686860] ${isLarge ? "" : "text-sm"} leading-relaxed mb-4 ${isLarge ? "flex-grow" : ""}`}>
          {project.description}
        </p>

        {project.badge && (
          <div className="mb-4">
            <span className="px-3 py-1 text-xs font-bold uppercase bg-[#DDE5FA] text-[#173FAA] border border-[#2457E6]">
              {project.badge}
            </span>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-medium bg-[#FAF9F4] text-[#3E3F39] border border-[#171816]/25"
            >
              {t}
            </span>
          ))}
        </div>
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
          {/* Large Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:row-span-2"
          >
            <ProjectCard project={projects[0]} index={0} isLarge />
          </motion.div>

          {/* Medium Cards */}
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
        </div>
      </div>
    </section>
  );
}
