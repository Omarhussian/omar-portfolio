import type { ExhibitId, ProjectId } from "./types";

/** Exhibits that open the museum-card dialog. The arcade opens Snake instead. */
export type DialogId = Exclude<ExhibitId, "arcade">;

export interface ProjectContent {
  title: string;
  category: string;
  description: string;
  highlights?: string[];
  tech: string[];
  badge?: string;
}

export interface TextRun {
  text: string;
  emphasis?: "strong" | "accent";
}

export interface ExperienceContent {
  title: string;
  company: string;
  period: string;
  focus: string;
  current: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export const PROJECT_ORDER: readonly ProjectId[] = [
  "banks",
  "hertz",
  "aegean",
  "vault",
  "parmax",
];

export const projects: Record<ProjectId, ProjectContent> = {
  banks: {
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
  },
  hertz: {
    title: "Hertz",
    category: "Travel",
    description:
      "Architected UI primitives and a scalable component library for a high-traffic booking platform, with component-driven development for performance and reuse.",
    tech: ["Sitecore JSS", "React", "TypeScript"],
  },
  aegean: {
    title: "Aegean Airlines",
    category: "Travel",
    description:
      "Multilingual booking modules on Sitecore JSS Headless. Built for scale and recognized at Ermis and the European Design Awards.",
    tech: ["Sitecore JSS", "React", "i18n"],
  },
  vault: {
    title: "Vault (In Development)",
    category: "3D Immersive E-commerce",
    description:
      "A high-fidelity shopping engine with React Three Fiber, focused on WebGL performance inside a Next.js product flow.",
    tech: ["Next.js", "R3F", "Cannon.js", "GLSL"],
    badge: "Case Study Coming Soon",
  },
  parmax: {
    title: "ParmaX & OSINT",
    category: "AI & Security",
    description:
      "Dashboards for security analysis with object detection, audio and video review, and real-time intelligence gathering.",
    tech: ["React", "AI Integration", "WebSocket"],
  },
};

export const about: TextRun[] = [
  { text: "I am a Senior Engineer with a deep focus on " },
  { text: "engineering impact", emphasis: "strong" },
  { text: " and shipping " },
  { text: "high-performance", emphasis: "strong" },
  { text: ", " },
  { text: "secure", emphasis: "strong" },
  { text: " interfaces that drive measurable business outcomes. Currently at " },
  { text: "Adree", emphasis: "accent" },
  {
    text: ", I build cross-platform mobile products. Previously at Significa, I led front-end architecture for high-profile clients like ",
  },
  { text: "Hertz", emphasis: "strong" },
  { text: " and " },
  { text: "Aegean", emphasis: "strong" },
  { text: ", and engineered secure banking experiences for " },
  { text: "FabMisr", emphasis: "strong" },
  { text: " and " },
  { text: "NBE", emphasis: "strong" },
  { text: ". I’m a " },
  { text: "remote-first advocate", emphasis: "strong" },
  { text: " with an " },
  { text: "engineering leadership", emphasis: "strong" },
  {
    text: " mindset and aligning product, design, and delivery while raising quality bars across performance, reliability, and security.",
  },
];

export const experiences: ExperienceContent[] = [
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

export const skillGroups: SkillGroup[] = [
  {
    title: "Core",
    skills: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "React Native"],
  },
  {
    title: "State & Testing",
    skills: ["Redux", "Context API", "Cypress", "Jest"],
  },
  {
    title: "Styling & Tools",
    skills: ["Tailwind CSS", "AntDesign", "Bootstrap", "Webpack", "Vite", "Git/Agile"],
  },
];
