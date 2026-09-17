"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// ============================================================
// ROLE SWITCHER DATA
// ============================================================

const roles = [
  "AI Engineer",
  "Full Stack Developer",
  "GenAI Systems Builder",
  "Data Engineer",
]

// ============================================================
// MAGNETIC BUTTON
// ============================================================

function MagneticButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = "translate(0, 0)"
    ref.current.style.transition = "transform 0.3s ease"
  }, [])

  const handleMouseEnter = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transition = "transform 0.1s ease"
  }, [])

  return (
    <button
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {children}
    </button>
  )
}

// ============================================================
// MAGNETIC LINK
// ============================================================

function MagneticLink({
  children,
  className = "",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = "translate(0, 0)"
    ref.current.style.transition = "transform 0.3s ease"
  }, [])

  const handleMouseEnter = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transition = "transform 0.1s ease"
  }, [])

  return (
    <a
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {children}
    </a>
  )
}

// ============================================================
// HERO COMPONENT
// ============================================================

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Role cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToProjects = () => {
    const el = document.getElementById("about")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
      el.focus()
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 dot-grid-bg opacity-40" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-200/25 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-amber-200/20 rounded-full blur-[80px]"
        />
      </div>

      {/* Content */}
      <div className="text-center z-10 max-w-5xl mx-auto px-6 pt-10">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <h1
            id="hero-heading"
            className="font-outfit font-black tracking-tighter leading-[0.85]"
          >
            <span className="block text-6xl md:text-8xl lg:text-9xl gradient-text-primary">
              DEVASHISH
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl text-foreground mt-2">
              BOSE
            </span>
          </h1>
        </motion.div>

        {/* Role Switcher */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="h-10 mb-8 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-2xl font-outfit font-semibold text-aura-indigo tracking-wide"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-lg md:text-xl text-muted-foreground font-inter max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Building production-ready GenAI systems, RAG pipelines, scalable
          backends, and modern web applications.
        </motion.p>

        {/* Terminal Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="font-jetbrains-mono text-sm bg-card border border-border rounded-xl p-4 text-left shadow-sm">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] text-muted-foreground/50 ml-2">
                terminal
              </span>
            </div>
            <div className="space-y-1">
              <div>
                <span className="text-emerald-600 dark:text-emerald-400">❯</span>
                <span className="text-foreground/80"> whoami</span>
              </div>
              <div className="text-indigo-600 dark:text-indigo-400">
                → ai-engineer + full-stack-developer
              </div>
              <div>
                <span className="text-emerald-600 dark:text-emerald-400">❯</span>
                <span className="text-foreground/80"> cat focus.txt</span>
              </div>
              <div className="text-muted-foreground">
                GenAI · RAG · LLMs · React · Node.js · FastAPI
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <MagneticButton
            onClick={scrollToProjects}
            className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-outfit font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900/30 transition-shadow duration-300 text-sm"
            aria-label="View my work"
          >
            View My Work
          </MagneticButton>

          <MagneticButton
            onClick={(e) => {
              e.preventDefault()
              const link = document.createElement("a")
              link.href = "/Resume_latest.pdf"
              link.download = "Devashish_Bose_Resume.pdf"
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
            }}
            className="flex items-center gap-2 px-8 py-3.5 border border-border/50 text-foreground font-outfit font-bold rounded-xl hover:border-aura-indigo/50 hover:bg-aura-indigo/5 transition-all duration-300 text-sm"
            aria-label="Download resume as PDF"
          >
            <Download size={16} />
            Download Resume
          </MagneticButton>
        </motion.div>

        {/* Social Links */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.6 }}
          aria-label="Social media links"
          className="flex items-center justify-center gap-3 mb-16"
        >
          <MagneticLink
            href="https://github.com/devashish588"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border/30 hover:border-aura-indigo/40 hover:bg-aura-indigo/5 transition-all duration-300"
            aria-label="GitHub profile"
          >
            <Github size={20} className="text-muted-foreground" />
          </MagneticLink>
          <MagneticLink
            href="https://linkedin.com/in/devashish-bose-bb044223a"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border/30 hover:border-aura-indigo/40 hover:bg-aura-indigo/5 transition-all duration-300"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={20} className="text-muted-foreground" />
          </MagneticLink>
          <MagneticLink
            href="mailto:bosedevashish7@gmail.com"
            className="p-3 rounded-xl border border-border/30 hover:border-aura-indigo/40 hover:bg-aura-indigo/5 transition-all duration-300"
            aria-label="Email"
          >
            <Mail size={20} className="text-muted-foreground" />
          </MagneticLink>
        </motion.nav>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.8 }}
          onClick={scrollToProjects}
          className="mx-auto block"
          aria-label="Scroll to About section"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown
              size={24}
              className="text-muted-foreground/50 hover:text-aura-indigo transition-colors"
            />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
