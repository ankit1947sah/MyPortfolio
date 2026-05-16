"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const skills = [
  { name: "Python", category: "Language" },
  { name: "React.js", category: "Frontend" },
  { name: "Node.js / Express", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "AI/ML", category: "Domain" },
  { name: "Agentic AI", category: "Domain" },
  { name: "NumPy / Pandas", category: "Data Science" },
  { name: "Matplotlib / Seaborn", category: "Data Science" },
  { name: "Django / Flask", category: "Backend" },
  { name: "Git & GitHub", category: "Tools" },
  { name: "Tailwind CSS", category: "Frontend" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mb-4">
            Technical Arsenal
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: any; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5, scale: 1.05 }}
      className="relative glass rounded-xl p-6 flex flex-col items-center justify-center text-center group cursor-pointer"
    >
      {/* Animated glow border */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#b026ff] opacity-0 blur-sm transition-opacity duration-300 -z-10"
        animate={{ opacity: isHovered ? 0.7 : 0 }}
      />
      <div className="absolute inset-[1px] bg-[#030014] rounded-xl -z-10" />

      <h3 className={`font-bold text-lg mb-1 transition-colors duration-300 ${isHovered ? 'text-white' : 'text-gray-300'}`}>
        {skill.name}
      </h3>
      <p className="text-xs text-[#00f0ff] uppercase tracking-wider font-semibold">
        {skill.category}
      </p>
      
      {/* Subtly floating particle inside */}
      <motion.div
        className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#b026ff]"
        animate={{
          y: [0, -5, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          repeat: Infinity,
          duration: 2 + Math.random(),
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}
