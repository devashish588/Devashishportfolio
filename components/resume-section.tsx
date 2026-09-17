"use client"

import { useRef } from "react"
import { Download, FileText, Briefcase, GraduationCap, Award } from "lucide-react"
import { motion, useInView } from "framer-motion"

const quickHighlights = [
  {
    icon: Briefcase,
    label: "3 Internships",
    detail: "AI, Full Stack, Analytics",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-200 dark:border-blue-500/20",
  },
  {
    icon: GraduationCap,
    label: "B.Tech in IoT",
    detail: "MITS, RGPV Gwalior",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    border: "border-violet-200 dark:border-violet-500/20",
  },
  {
    icon: Award,
    label: "3 Certifications",
    detail: "Oracle AI, AWS, GitHub",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-200 dark:border-amber-500/20",
  },
  {
    icon: FileText,
    label: "12+ Projects",
    detail: "AI, Full Stack, Data Science",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    border: "border-emerald-200 dark:border-emerald-500/20",
  },
]

export default function ResumeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="resume" className="py-24 px-6" aria-labelledby="resume-heading">
      <div className="max-w-4xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-number block mb-4">05 / Resume</span>
          <h2
            id="resume-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            Resume
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-xl mx-auto leading-relaxed">
            A quick snapshot of my experience, education, and skills — or download the full PDF.
          </p>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl border border-border/30 bg-card/30 backdrop-blur-sm p-8 md:p-10"
        >
          {/* Quick Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {quickHighlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                className="text-center p-4 rounded-xl bg-muted/10 border border-border/20"
              >
                <div className={`w-10 h-10 mx-auto rounded-xl ${item.bg} border ${item.border} flex items-center justify-center mb-3`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="text-sm font-bold font-outfit text-foreground block">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground font-inter">
                  {item.detail}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Key Skills Summary */}
          <div className="mb-8">
            <h3 className="text-xs font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-4">
              Core Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Python", "React", "Vite", "FastAPI", "LangChain", "LangGraph",
                "PostgreSQL", "Node.js", "Express.js", "Tailwind CSS", "Docker",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs font-medium font-outfit rounded-full bg-aura-indigo/10 text-aura-indigo border border-aura-indigo/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Download CTA */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground font-inter mb-4">
              Want the complete picture? Download my detailed resume.
            </p>
            <button
              onClick={(e) => {
                e.preventDefault()
                const link = document.createElement("a")
                link.href = "/Resume_latest.pdf"
                link.download = "Devashish_Bose_Resume.pdf"
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
              }}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-outfit font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900/30 transition-all duration-300 hover:scale-105 text-sm"
            >
              <Download size={18} />
              Download Resume (PDF)
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
