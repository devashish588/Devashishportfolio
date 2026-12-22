"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Brain, Code2, BarChart3, HeartPulse, GraduationCap } from "lucide-react"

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
    company: "MedaVida",
    role: "AI SDE Intern",
    period: "Nov 2026 – Present",
    type: "AI Software Engineering",
    highlights: [
      "Working on a healthcare platform (Django + React) with practice, supplier, credentialing and admin portals",
      "Researched payment-gateway integration and authored the team briefing: US vs. India gateways, tokenized card handling, webhook confirmation, and a staged rollout plan",
      "Resolving Jira tickets with Claude Code, with PRs moving through code review and QA on staging to production",
    ],
    technologies: ["Django", "React", "Python", "Payments", "Claude Code", "Jira"],
    accentColor: "emerald",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
    borderColor: "border-emerald-200 dark:border-emerald-500/20",
    icon: HeartPulse,
  },
  {
    company: "Praroh Foundation",
    role: "AI Research and Implementation Intern",
    period: "Nov 2026 – Present",
    type: "AI Research",
    highlights: [
      "Working on Dear MiTaWa, an AI mentor helping Grades 9–12 and first-year students reason through their textbooks",
      "On the AI/LLM Model & Training track: evaluating the prototype against its design principles — textbook-grounded answers, built-in safety, and guiding questions over direct answers",
      "Defining student problem statements to steer model evaluation and training",
    ],
    technologies: ["LLM Evaluation", "AI Safety", "Prompt Engineering", "EdTech"],
    accentColor: "amber",
    iconColor: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-500/10",
    borderColor: "border-amber-200 dark:border-amber-500/20",
    icon: GraduationCap,
  },
  {
    company: "Ethara AI",
    role: "LLM Post-Trainer Intern",
    period: "Feb 2026 – Jun 2026",
    type: "AI Engineering",
    highlights: [
      "Evaluated 100+ LLM outputs daily for RLHF and SFT, flagging hallucinations and instruction-following failures",
      "Wrote and refined prompts and annotated model responses to build post-training data",
      "Diagnosed recurring failure modes whose patterns shaped dataset curation priorities",
    ],
    technologies: ["RLHF", "SFT", "LLMs", "Prompt Engineering", "AI Evaluation"],
    accentColor: "violet",
    iconColor: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-50 dark:bg-violet-500/10",
    borderColor: "border-violet-200 dark:border-violet-500/20",
    icon: Brain,
  },
  {
    company: "Bluestock Fintech",
    role: "Full Stack Developer Intern",
    period: "Jan 2026 – Mar 2026",
    type: "Full Stack Development",
    highlights: [
      "Shipped Taskerzzz end-to-end — JWT authentication, RBAC for Admin/Tasker separation",
      "Built task assignment, deadline tracking, and overdue-monitoring dashboard",
      "Designed normalized PostgreSQL schema using Prisma ORM for users, projects, and tasks",
      "Deployed to production at taskerzzz-production.up.railway.app",
    ],
    technologies: ["React", "Vite", "Node.js", "Express.js", "PostgreSQL", "Prisma", "JWT"],
    accentColor: "blue",
    iconColor: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-500/10",
    borderColor: "border-blue-200 dark:border-blue-500/20",
    icon: Code2,
  },
  {
    company: "Elevate Labs",
    role: "Data Analyst Intern",
    period: "Jul 2025 – Oct 2025",
    type: "Data Analytics",
    highlights: [
      "Processed large-scale datasets with Python (Pandas, NumPy) to extract actionable business insights",
      "Built Power BI dashboards for stakeholder KPI tracking and business performance",
      "Recognized as Best Performer of the internship cohort",
      "Delivered comprehensive data storytelling for executive decision-making",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Power BI", "SQL"],
    accentColor: "cyan",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-50 dark:bg-cyan-500/10",
    borderColor: "border-cyan-200 dark:border-cyan-500/20",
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
