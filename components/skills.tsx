"use client"

import { useRef } from "react"
import {
  Brain,
  Layout,
  Server,
  Database,
  BarChart3,
  PieChart,
  Wrench,
  BadgeCheck,
  FlaskConical,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"
import { motion, useInView } from "framer-motion"

// ============================================================
// DATA
// ============================================================

interface StackCategory {
  title: string
  icon: LucideIcon
  skills: string[]
  gradient: string
  iconColor: string
  bgColor: string
  borderColor: string
}

const categories: StackCategory[] = [
  {
    title: "AI & LLM Engineering",
    icon: Brain,
    skills: ["Python", "LangChain", "LangGraph", "RAG", "Embeddings", "Hybrid Retrieval (BM25, RRF)", "Reranking", "Vector Search", "HuggingFace"],
    gradient: "from-violet-500 to-purple-500",
    iconColor: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-50 dark:bg-violet-500/10",
    borderColor: "border-violet-200 dark:border-violet-500/20",
  },
  {
    title: "Frontend Engineering",
    icon: Layout,
    skills: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML5", "CSS3"],
    gradient: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-500/10",
    borderColor: "border-blue-200 dark:border-blue-500/20",
  },
  {
    title: "Backend Systems",
    icon: Server,
    skills: ["FastAPI", "Flask", "Django", "Node.js", "Express.js", "REST APIs", "SSE", "JWT", "Pydantic", "SQLAlchemy", "Prisma"],
    gradient: "from-emerald-500 to-green-500",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
    borderColor: "border-emerald-200 dark:border-emerald-500/20",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "ChromaDB", "FAISS"],
    gradient: "from-amber-500 to-orange-500",
    iconColor: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-500/10",
    borderColor: "border-amber-200 dark:border-amber-500/20",
  },
  {
    title: "Data & ML",
    icon: BarChart3,
    skills: ["Pandas", "NumPy", "Scikit-Learn", "OpenCV", "Tesseract OCR", "Hadoop", "Hive"],
    gradient: "from-rose-500 to-pink-500",
    iconColor: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50 dark:bg-rose-500/10",
    borderColor: "border-rose-200 dark:border-rose-500/20",
  },
  {
    title: "Visualization",
    icon: PieChart,
    skills: ["Power BI", "Tableau", "Streamlit", "Matplotlib"],
    gradient: "from-teal-500 to-cyan-500",
    iconColor: "text-teal-600 dark:text-teal-400",
    bgColor: "bg-teal-50 dark:bg-teal-500/10",
    borderColor: "border-teal-200 dark:border-teal-500/20",
  },
  {
    title: "DevOps & Tools",
    icon: Wrench,
    skills: ["Git", "Docker", "GitHub Actions", "Prometheus", "Railway", "Vercel", "Jupyter"],
    gradient: "from-indigo-500 to-blue-500",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-50 dark:bg-indigo-500/10",
    borderColor: "border-indigo-200 dark:border-indigo-500/20",
  },
  {
    title: "LLM Evaluation & Testing",
    icon: FlaskConical,
    skills: ["RLHF", "SFT", "Prompt Engineering", "Hallucination Analysis", "Recall@k", "MRR", "NDCG", "pytest"],
    gradient: "from-rose-500 to-pink-500",
    iconColor: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-50 dark:bg-rose-500/10",
    borderColor: "border-rose-200 dark:border-rose-500/20",
  },
]

// All skills for the marquee ticker
const allSkills = [
  "Python", "JavaScript", "FastAPI", "LangChain", "LangGraph", "HuggingFace", "React", "Vite",
  "Node.js", "Express.js", "PostgreSQL", "MongoDB", "ChromaDB", "FAISS", "Docker", "Tailwind CSS",
  "Streamlit", "Flask", "Django", "Pandas", "NumPy", "Power BI", "RLHF",
  "SFT", "RAG", "REST APIs", "Scikit-Learn", "Git", "Prisma", "JWT",
  "TypeScript", "SQLite", "SQLAlchemy", "BM25", "OpenCV", "Tesseract", "pytest", "GitHub Actions",
]

interface Certification {
  name: string
  org: string
  date: string
  /** Public credential / verification URL. The "Verify" link shows only when set. */
  url?: string
}

const certifications: Certification[] = [
  { name: "Oracle Agentic AI Foundations Associate", org: "Oracle University", date: "Jun 2026" },
  { name: "GitHub Foundations Certification", org: "GitHub Education", date: "Jun 2026" },
]

const coreCompetencies = [
  "Data Cleaning & Preprocessing",
  "Machine Learning Algorithms",
  "Statistical Analysis",
  "Dashboarding & Visualization",
  "SQL & Database Management",
  "A/B Testing & Inference",
  "Microcontroller Programming",
  "Critical Thinking",
]

// ============================================================
// ANIMATION VARIANTS
// ============================================================

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
}

// ============================================================
// CATEGORY CARD
// ============================================================

function CategoryCard({ category, index }: { category: StackCategory; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group professional-card p-6 rounded-2xl hover:border-aura-indigo/30 transition-all duration-500"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl ${category.bgColor} border ${category.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <category.icon className={`w-5 h-5 ${category.iconColor}`} />
        </div>
        <h3 className="text-base font-bold font-outfit text-foreground group-hover:text-aura-indigo transition-colors duration-300">
          {category.title}
        </h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={`px-3 py-1.5 text-xs font-medium font-outfit rounded-lg ${category.bgColor} ${category.iconColor} border ${category.borderColor} hover:scale-105 transition-transform duration-200`}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

// ============================================================
// MARQUEE TICKER
// ============================================================

function SkillsMarquee() {
  return (
    <div className="relative overflow-hidden py-6 mb-12">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-background to-transparent" />

      {/* Marquee track */}
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Duplicate for seamless loop */}
        {[...allSkills, ...allSkills].map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="inline-flex items-center mx-3 px-4 py-2 rounded-full bg-muted/20 border border-border/30 text-sm font-medium font-outfit text-muted-foreground hover:text-foreground hover:border-aura-indigo/30 transition-all duration-300"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-aura-indigo to-dill-green mr-2" />
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="min-h-screen py-24 px-6" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <span className="section-number block mb-4">03 / Technical Expertise</span>
          <h2
            id="skills-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            Engineering Stack
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl leading-relaxed">
            A diverse toolkit spanning AI/ML, full-stack development, data
            engineering, and DevOps — built through production projects and
            real-world problem solving.
          </p>
        </motion.div>

        {/* Skills Marquee */}
        <SkillsMarquee />

        {/* Category Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mb-16"
        >
          {categories.map((category, index) => (
            <CategoryCard key={category.title} category={category} index={index} />
          ))}
        </motion.div>

        {/* Core Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-sm font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-6">
            Core Competencies
          </h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap gap-3"
          >
            {coreCompetencies.map((competency, index) => (
              <motion.span
                key={competency}
                variants={scaleIn}
                className="px-4 py-2 rounded-xl bg-muted/20 border border-border/30 text-sm font-medium font-inter text-foreground/80 hover:border-aura-indigo/30 hover:text-aura-indigo transition-all duration-300"
              >
                {competency}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-6">
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 p-5 rounded-xl bg-card border border-border/60 hover:border-aura-indigo/30 transition-colors duration-300"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-aura-indigo/10 border border-aura-indigo/20 flex items-center justify-center flex-shrink-0">
                    <BadgeCheck className="w-5 h-5 text-aura-indigo" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-foreground font-semibold font-outfit text-sm leading-snug">
                      {cert.name}
                    </h4>
                    <p className="text-muted-foreground text-xs font-medium mt-1">
                      {cert.org}
                    </p>
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between text-xs">
                  <span className="text-muted-foreground font-jetbrains-mono">Issued {cert.date}</span>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-aura-indigo hover:underline"
                      aria-label={`Verify ${cert.name}`}
                    >
                      Verify
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
