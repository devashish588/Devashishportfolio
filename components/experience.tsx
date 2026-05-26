"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Brain, Code2, BarChart3 } from "lucide-react"

// ============================================================
// DATA
// ============================================================

interface Experience {
  company: string
  role: string
  period: string
  type: string
  highlights: string[]
  technologies: string[]
  accentColor: string
  iconColor: string
  bgColor: string
  borderColor: string
  icon: typeof Brain
}

const experiences: Experience[] = [
  {
    company: "Ethara AI",
    role: "LLM Post-Training Intern",
    period: "Mar 2026 – May 2026",
    type: "AI Engineering",
    highlights: [
      "Executed RLHF workflows for large language model alignment and quality optimization",
      "Built SFT (Supervised Fine-Tuning) pipelines for domain-specific model training",
      "Developed prompt engineering frameworks and evaluation workflows",
      "Improved conversational consistency and model quality through systematic AI data annotation",
      "Contributed to model quality optimization achieving measurable improvements in output coherence",
    ],
    technologies: ["RLHF", "SFT", "LLMs", "Prompt Engineering", "AI Evaluation"],
    accentColor: "violet",
    iconColor: "text-violet-600",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    icon: Brain,
  },
  {
    company: "Bluestock Fintech",
    role: "Full Stack Developer Intern",
    period: "Jan 2026 – Jun 2026",
    type: "Full Stack Development",
    highlights: [
      "Built Logic Looper — a daily puzzle platform with React architecture and real-time user engagement",
      "Implemented IndexedDB sync with PostgreSQL for offline-first data persistence",
      "Designed and built achievement system with GitHub-style activity heatmap",
      "Developed responsive UX components with production-grade authentication system",
      "Deployed to production with scalable backend infrastructure and REST API integration",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "IndexedDB", "REST APIs"],
    accentColor: "blue",
    iconColor: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    icon: Code2,
  },
  {
    company: "Elevate Labs",
    role: "Data Analyst Intern",
    period: "Jun 2025 – Jul 2025",
    type: "Data Analytics",
    highlights: [
      "Built interactive Power BI dashboards for KPI analytics and business performance tracking",
      "Delivered data-driven business insights through comprehensive data storytelling",
      "Recognized as best performer for analytical depth and presentation quality",
      "Processed and visualized complex datasets for executive decision-making",
    ],
    technologies: ["Power BI", "DAX", "SQL", "Excel", "Data Visualization"],
    accentColor: "cyan",
    iconColor: "text-cyan-600",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    icon: BarChart3,
  },
]

// ============================================================
// EXPERIENCE CARD
// ============================================================

function ExperienceCard({
  experience,
  index,
}: {
  experience: Experience
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-border/50 to-transparent hidden lg:block" />

      <div className="flex gap-6 lg:gap-10">
        {/* Timeline dot */}
        <div className="hidden lg:flex flex-col items-center pt-2">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.3, type: "spring" }}
            className={`w-4 h-4 rounded-full ${experience.bgColor} border-2 ${experience.borderColor} relative z-10`}
          >
            <span className={`absolute inset-0 rounded-full ${experience.bgColor} status-pulse`} />
          </motion.div>
        </div>

        {/* Card */}
        <div className="flex-1 group professional-card rounded-2xl p-6 md:p-8 hover:border-aura-indigo/30 transition-all duration-500 mb-8">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl ${experience.bgColor} border ${experience.borderColor} flex items-center justify-center`}
              >
                <experience.icon className={`w-5 h-5 ${experience.iconColor}`} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-outfit text-foreground group-hover:text-aura-indigo transition-colors duration-300">
                  {experience.company}
                </h3>
                <p className={`text-sm font-medium font-outfit ${experience.iconColor}`}>
                  {experience.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs font-outfit font-medium rounded-full bg-muted/20 border border-border/30 text-muted-foreground">
                {experience.period}
              </span>
              <span
                className={`px-3 py-1 text-xs font-outfit font-medium rounded-full ${experience.bgColor} border ${experience.borderColor} ${experience.iconColor}`}
              >
                {experience.type}
              </span>
            </div>
          </div>

          {/* Highlights */}
          <ul className="space-y-3 mb-6">
            {experience.highlights.map((highlight, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 text-sm"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r ${
                    experience.accentColor === "violet"
                      ? "from-violet-500 to-purple-500"
                      : experience.accentColor === "blue"
                      ? "from-blue-500 to-cyan-500"
                      : "from-cyan-500 to-teal-500"
                  }`}
                />
                <span className="text-muted-foreground font-inter leading-relaxed">
                  {highlight}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium font-outfit rounded-full bg-muted/20 text-foreground/70 border border-border/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="experience"
      className="py-24 px-6"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-5xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-number block mb-4">02 / Experience</span>
          <h2
            id="experience-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            Experience
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl leading-relaxed">
            From AI model training to production web applications — hands-on
            experience building real systems at real companies.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
