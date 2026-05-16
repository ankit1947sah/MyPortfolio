import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full">
      <Hero />
      <div className="gradient-divider w-full" />
      <About />
      <div className="gradient-divider w-full" />
      <Skills />
      <div className="gradient-divider w-full" />
      <Projects />
      <div className="gradient-divider w-full" />
      <Experience />
      <div className="gradient-divider w-full" />
      <Contact />

      {/* Footer */}
      <footer className="w-full py-8 text-center border-t border-white/10 relative z-10 mt-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-2xl font-bold font-outfit mb-2" style={{ background: "linear-gradient(to right, #00f0ff, #b026ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Ankit Kumar
          </p>
          <p className="text-gray-500 text-sm mb-4">Full Stack Developer & AI Enthusiast</p>
          <div className="gradient-divider w-48 mx-auto mb-4" />
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Full Stack Developer and AI enthusiast passionate about building futuristic digital experiences, intelligent AI systems, and immersive web interfaces with modern technologies.
          </p>
        </div>
      </footer>
    </main>
  );
}

