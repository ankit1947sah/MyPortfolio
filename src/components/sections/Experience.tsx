"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";

const timeline = [
  {
    title: "Full Stack Development Internship",
    org: "SkillCraft Technology",
    date: "Recent",
    icon: <Briefcase className="w-6 h-6 text-[#00f0ff]" />,
    color: "from-[#00f0ff] to-blue-500",
    desc: "Developed and maintained full-stack web applications, collaborating with the team to deliver scalable solutions."
  },
  {
    title: "Bachelor of Computer Applications",
    org: "Maharishi Markandeshwar University",
    date: "2024 - 2027",
    icon: <GraduationCap className="w-6 h-6 text-[#b026ff]" />,
    color: "from-[#b026ff] to-purple-600",
    desc: "Focusing on software engineering, data structures, and modern web development technologies."
  },
  {
    title: "Oracle AI Foundation Associate",
    org: "Oracle",
    date: "Certified",
    icon: <Award className="w-6 h-6 text-[#00f0ff]" />,
    color: "from-[#00f0ff] to-cyan-400",
    desc: "Achieved foundational certification in AI concepts, machine learning, and Oracle AI services."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mb-4">
            Journey & Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#00f0ff]/20 via-[#b026ff]/20 to-transparent md:-ml-[2px]" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }: { item: any; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Center Node */}
      <div className="absolute left-[16px] md:left-1/2 w-7 h-7 rounded-full bg-[#030014] border-4 border-[#b026ff] md:-translate-x-1/2 flex items-center justify-center z-10 box-glow">
        <div className="w-2 h-2 rounded-full bg-[#00f0ff]" />
      </div>

      {/* Content */}
      <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'} text-left ${isEven ? 'md:text-left' : 'md:text-right'}`}>
        <div className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
          <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
          
          <div className={`flex items-center gap-4 mb-4 ${isEven ? '' : 'md:flex-row-reverse'}`}>
            <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10`}>
              {item.icon}
            </div>
            <div>
              <span className="text-[#00f0ff] text-sm font-bold tracking-wider uppercase">{item.date}</span>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
            </div>
          </div>
          
          <h4 className="text-lg text-gray-300 font-semibold mb-2">{item.org}</h4>
          <p className="text-gray-400">{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
}
