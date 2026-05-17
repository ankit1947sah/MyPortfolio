"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen md:h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 md:pt-20 md:pb-0"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow behind hero text */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 50%, rgba(0,240,255,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 50%, rgba(176,38,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content Row */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Left: Text */}
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-[#00f0ff] font-mono mb-3 tracking-widest"
            >
              &lt; Hello World /&gt;
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-extrabold font-outfit text-white mb-5 leading-tight tracking-tight"
              style={{ textShadow: "0 0 40px rgba(0,240,255,0.3)" }}
            >
              Ankit Kumar
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-base md:text-lg text-gray-300 mb-8 max-w-xl leading-relaxed"
            >
              <span className="text-white font-semibold">BCA student passionate about AI, Data Science, and modern web development. Skilled in building user-friendly applications with a strong focus on UI/UX, clean coding, and problem-solving. Proficient in Git/GitHub, debugging, and continuously learning emerging technologies to create efficient and impactful digital solutions.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="px-8 py-3 rounded-full text-white font-bold hover:scale-105 transition-transform text-sm md:text-base"
                style={{
                  background: "linear-gradient(135deg, #00f0ff, #b026ff)",
                  boxShadow: "0 0 25px rgba(0,240,255,0.35)",
                }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 rounded-full border border-white/20 backdrop-blur-md bg-white/5 text-white font-bold hover:bg-white/10 transition-colors text-sm md:text-base"
              >
                Contact Me
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=1aNWoMRLeQpMTtylAWTevo5bd8S0xprig"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-full border border-[#00f0ff]/40 text-[#00f0ff] font-bold hover:bg-[#00f0ff]/10 transition-colors text-sm md:text-base"
              >
                Download CV
              </a>
            </motion.div>


          </motion.div>
        </div>

        {/* Right: Glassmorphism Avatar Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="w-full md:w-1/2 flex justify-center items-center"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative"
          >
            {/* Outer glow ring */}
            <div
              className="absolute -inset-4 rounded-3xl blur-2xl opacity-40"
              style={{
                background: "linear-gradient(135deg, rgba(0,240,255,0.5), rgba(176,38,255,0.5))",
              }}
            />

            {/* Main card */}
            <div
              className="relative w-72 md:w-80 rounded-3xl overflow-hidden border border-white/10"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.05), rgba(0,0,0,0.4))",
                backdropFilter: "blur(20px)",
                boxShadow:
                  "0 25px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              {/* Avatar placeholder area */}
              <div
                className="h-80 w-full flex items-center justify-center relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(145deg, #0f0f2a, #1a0533)",
                }}
              >
                {/* Abstract decorative rings */}
                <div
                  className="absolute w-48 h-48 rounded-full border border-[#00f0ff]/20"
                  style={{ boxShadow: "0 0 40px rgba(0,240,255,0.1) inset" }}
                />
                <div
                  className="absolute w-36 h-36 rounded-full border border-[#b026ff]/20"
                  style={{ boxShadow: "0 0 30px rgba(176,38,255,0.1) inset" }}
                />
                {/* Avatar Image */}
                <div className="absolute inset-0 z-10 w-full h-full">
                  <img src="/images/ankit.jpeg" alt="Ankit Kumar" className="w-full h-full object-cover object-top" />
                </div>
              </div>

              {/* Card Info */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-white mb-1">Ankit Kumar</h2>
                <p className="text-[#00f0ff] text-sm font-mono mb-4">Full Stack Developer</p>

                <div className="flex gap-3">
                  {["React", "Python", "AI/ML"].map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-gray-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom status bar */}
              <div className="px-6 pb-5 flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <span className="text-green-400 text-xs font-mono">Available for work</span>
              </div>
            </div>

            {/* Floating particles around card */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: i % 2 === 0 ? "#00f0ff" : "#b026ff",
                  top: `${20 + i * 22}%`,
                  left: i % 2 === 0 ? "-16px" : "auto",
                  right: i % 2 !== 0 ? "-16px" : "auto",
                  boxShadow: `0 0 8px ${i % 2 === 0 ? "#00f0ff" : "#b026ff"}`,
                }}
                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + i * 0.5,
                  ease: "easeInOut",
                  delay: i * 0.4,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-[28px] h-[46px] rounded-full border-2 border-white/20 flex justify-center pt-2">
          <motion.div
            className="w-1 h-3 rounded-full"
            style={{ background: "linear-gradient(to bottom, #00f0ff, #b026ff)" }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
        <p className="text-gray-600 text-xs text-center mt-2 font-mono">scroll</p>
      </motion.div>
    </section>
  );
}
