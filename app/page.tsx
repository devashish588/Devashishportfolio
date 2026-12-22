"use client"

import { useState } from "react"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import ResumeSection from "@/components/resume-section"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Chatbot from "@/components/chatbot"
import CustomCursor from "@/components/custom-cursor"
import Navigation from "@/components/navigation"
import ScrollProgress from "@/components/scroll-progress"

export default function Home() {
  const [currentSection, setCurrentSection] = useState("home")

  return (
    <>
      {/* Background layers */}
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="geo-grid" aria-hidden="true" />
      <div className="corner-glow corner-glow-tl" aria-hidden="true" />
      <div className="corner-glow corner-glow-br" aria-hidden="true" />

      <main
        id="main-content"
        className="min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-300"
        tabIndex={-1}
      >
        <CustomCursor />
        <ScrollProgress />
        <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />

        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <ResumeSection />
        <Contact />
        <Footer />
        <Chatbot />
      </main>
    </>
  )
}
