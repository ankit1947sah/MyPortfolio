"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";

const projects = [
  {
    title: "Crackit Interview with AI",
    desc: "AI-powered interview preparation platform with mock interviews and feedback.",
    tags: ["Next.js", "AI", "Django", "Tailwind"],
    github: "#",
    demo: "#"
  },
  {
    title: "Gesture Snake Game",
    desc: "Snake game controlled using hand gestures and computer vision.",
    tags: ["Python", "OpenCV", "MediaPipe"],
    github: "#",
    demo: "#"
  },
  {
    title: "PDFwave",
    desc: "AI-powered PDF interaction and smart document assistant.",
    tags: ["React", "Python", "LLMs", "LangChain"],
    github: "#",
    demo: "#"
  },
  {
    title: "chatbot_ai_agent",
    desc: "Intelligent AI chatbot agent with automation and contextual responses.",
    tags: ["Node.js", "Agentic AI", "OpenAI"],
    github: "#",
    demo: "#"
  },
  {
    title: "VoteGuide AI",
    desc: "AI-based election and candidate awareness platform.",
    tags: ["React", "Flask", "Gemini AI", "Tailwind"],
    github: "#",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative rounded-2xl glass p-1 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#00f0ff] to-[#b026ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      
      <div className="relative bg-[#050510] h-full rounded-xl p-6 flex flex-col z-10">
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00f0ff] transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 mb-6 flex-grow">
          {project.desc}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string, i: number) => (
            <span key={i} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-4 mt-auto">
          <a href={project.github} className="flex flex-1 items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10">
            <Code size={18} />
            <span>Code</span>
          </a>
          <a href={project.demo} className="flex flex-1 items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-[#00f0ff]/20 to-[#b026ff]/20 hover:from-[#00f0ff]/40 hover:to-[#b026ff]/40 text-white transition-colors border border-[#00f0ff]/30">
            <ExternalLink size={18} />
            <span>Live</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
