"use client";

import { motion } from "framer-motion";
import { User, Code, Brain, Layout, Rocket } from "lucide-react";

const aboutItems = [
  {
    icon: <User className="w-6 h-6 text-[#00f0ff]" />,
    title: "BCA Student",
    desc: "Currently pursuing Bachelor of Computer Applications at Maharishi Markandeshwar University.",
  },
  {
    icon: <Code className="w-6 h-6 text-[#b026ff]" />,
    title: "Data science",
    desc: "Built and deployed a machine learning model that successfully automated customer data analysis.",
  },
  {
    icon: <Code className="w-6 h-6 text-[#b026ff]" />,
    title: "Full Stack Developer",
    desc: "Passionate about building end-to-end web applications with modern tech stacks.",
  },
  {
    icon: <Brain className="w-6 h-6 text-[#00f0ff]" />,
    title: "AI & ML Learner",
    desc: "Deeply interested in Artificial Intelligence, Machine Learning, and Agentic AI development.",
  },
  {
    icon: <Layout className="w-6 h-6 text-[#b026ff]" />,
    title: "AI Agent",
    desc: "Building intelligent AI agents capable of automation, contextual understanding, decision-making, and real-time interactions.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-[#00f0ff]" />,
    title: "Problem Solver",
    desc: "Loves futuristic interfaces and solving real-world problems through code.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#00f0ff]/5 to-[#b026ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
