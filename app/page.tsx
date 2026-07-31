"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import LoadingScreen from "@/components/loading-screen"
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
import SmoothScroll from "@/components/smooth-scroll"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentSection, setCurrentSection] = useState("home")

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>

      {/* Background layers */}
      <div className="mesh-gradient" aria-hidden="true" />
      <div className="geo-grid" aria-hidden="true" />
      <div className="corner-glow corner-glow-tl" aria-hidden="true" />
      <div className="corner-glow corner-glow-br" aria-hidden="true" />

      {/* Fixed Availability Badge — top-right */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="fixed top-20 right-6 z-30"
      >
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium font-outfit shadow-sm backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 status-pulse" />
          Available for opportunities
        </span>
      </motion.div>

      <main
        id="main-content"
        className="min-h-screen bg-background text-foreground overflow-x-hidden transition-colors duration-300"
        tabIndex={-1}
      >
        <CustomCursor />
        <SmoothScroll />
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
