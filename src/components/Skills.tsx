"use client";

import { motion } from "framer-motion";

const skillCategories = [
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

export default function Skills() {
  return (
    <section className="py-32 px-6 bg-[#FAF9F4]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="comic-caption mb-4">Inventory / The Arsenal</h2>
          <p className="text-xl text-[#686860]">Technologies I work with daily</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="comic-panel relative bg-[#F2F0E8] p-6 overflow-hidden"
            >
              <div className="comic-halftone absolute -right-8 -top-8 h-24 w-24 opacity-20" />
              <h3 className="relative text-lg font-black uppercase text-[#171816] mb-5 border-b-2 border-[#171816] pb-3">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-2 text-sm font-medium bg-[#FAF9F4] text-[#3E3F39] border border-[#171816]/30 hover:border-[#2457E6] hover:text-[#173FAA] transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
