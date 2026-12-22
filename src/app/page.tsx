"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { FieldTraining } from "@/components/sections/FieldTraining";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#20251D] relative flex flex-col font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Stream */}
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <FieldTraining />
        <Certificates />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
