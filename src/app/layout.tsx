import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import BackgroundCanvas from "@/components/canvas/BackgroundCanvas";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ankit Kumar | Full Stack Developer & AI Enthusiast",
  description: "Cinematic 3D portfolio of Ankit Kumar. Explore my projects, skills, and experience in Full Stack Development and AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-[#030014] text-[#ededed] min-h-screen selection:bg-cyan-500/30 cursor-none`}
      >
        <LoadingScreen />
        <CustomCursor />
        <BackgroundCanvas />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
