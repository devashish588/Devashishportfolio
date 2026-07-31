"use client"

import { useRef, useCallback } from "react"
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Rocket,
  Cpu,
  Database,
  BarChart3,
  Brain,
  Code2,
  Layers,
  Zap,
  Target,
  TrendingUp,
  Users,
  Bot,
  Shield,
  type LucideIcon,
} from "lucide-react"
import { motion, useInView } from "framer-motion"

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
    transition: { staggerChildren: 0.08 },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
}

// ============================================================
// DATA
// ============================================================

interface SpotlightFeature {
  icon: LucideIcon
  title: string
  desc: string
}

interface RoadmapItem {
  phase: string
  title: string
  status: "completed" | "in-progress" | "planned"
}

const spotlightProject = {
  title: "Taskerzzz",
  subtitle: "Role-Based Collaboration Platform",
  description:
    "A full-stack role-based collaboration platform with Admin/Tasker separation, JWT authentication, RBAC, CRUD APIs for project/task management, deadline tracking, and overdue monitoring. Designed a normalized PostgreSQL schema using Prisma ORM with real-time productivity visibility via a centralized dashboard.",
  features: [
    { icon: Shield, title: "RBAC & JWT Auth", desc: "Secure role-based access control" },
    { icon: Users, title: "Admin/Tasker Roles", desc: "Separated role workflows" },
    { icon: Zap, title: "Deadline Tracking", desc: "Overdue monitoring dashboard" },
    { icon: Database, title: "Prisma ORM", desc: "Normalized PostgreSQL schema" },
    { icon: Layers, title: "CRUD APIs", desc: "Full project/task management" },
    { icon: Sparkles, title: "Live Dashboard", desc: "Real-time productivity visibility" },
  ] as SpotlightFeature[],
  roadmap: [
    { phase: "Phase 1", title: "Core Task Platform & RBAC", status: "completed" as const },
    { phase: "Phase 2", title: "AI-Powered Smart Features", status: "planned" as const },
    { phase: "Phase 3", title: "Team Collaboration System", status: "planned" as const },
    { phase: "Phase 4", title: "Analytics & Insights Dashboard", status: "planned" as const },
  ] as RoadmapItem[],
  technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "JWT"],
  github: "https://github.com/devashish588/Taskerzzz",
  liveUrl: "https://taskerzzz-production.up.railway.app/",
}

interface FeaturedProject {
  title: string
  category: string
  overview: string
  architectureHighlights: string[]
  engineeringChallenges: string[]
  impactMetrics: { value: string; label: string }[]
  technologies: string[]
  github: string
  liveUrl?: string
  accentColor: string
  accentClasses: { text: string; bg: string; border: string; gradient: string }
  icon: LucideIcon
}

const featuredProjects: FeaturedProject[] = [
  {
    title: "Applyr — AI Job Application Agent",
    category: "AI Engineering",
    overview:
      "A 5-agent autonomous LangGraph pipeline powered by Groq/Llama-4 for end-to-end job automation — web search via Tavily, 6-level resume parsing, JD fit scoring, cover letter generation, and cold email drafting with a hard confidence gate (<70% blocked). Ships with a real-time Flask dashboard featuring SSE, drag-and-drop JD upload, and dual email provider support.",
    architectureHighlights: [
      "5-agent autonomous LangGraph pipeline with Groq/Llama-4",
      "Tavily-powered web search for job discovery",
      "6-level resume parsing with JD fit scoring",
      "Hard confidence gate — blocks applications below 70% match",
    ],
    engineeringChallenges: [
      "Orchestrating 5 autonomous agents with reliable state management",
      "Building real-time SSE pipeline health diagnostics",
      "Implementing dual email provider fallback (Resend + Gmail OAuth)",
    ],
    impactMetrics: [
      { value: "5-Agent", label: "LangGraph Pipeline" },
      { value: "<70%", label: "Auto-Blocked" },
      { value: "Real-time", label: "SSE Dashboard" },
    ],
    technologies: ["LangGraph", "Groq", "Llama-4", "Flask", "PostgreSQL", "Tavily"],
    github: "https://github.com/devashish588/Applyr",
    accentColor: "emerald",
    accentClasses: {
      text: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      gradient: "from-emerald-500 to-teal-500",
    },
    icon: Bot,
  },
  {
    title: "Logic Looper",
    category: "Full Stack Development",
    overview:
      "A production-grade daily puzzle platform designed for developers to sharpen problem-solving skills. Features a GitHub-style activity heatmap, achievement system, and scalable offline-first architecture with real-time progress synchronization.",
    architectureHighlights: [
      "React SPA with component-driven state management",
      "PostgreSQL + IndexedDB offline-first sync engine",
      "RESTful API with JWT authentication flow",
      "SVG-based GitHub-style activity heatmap renderer",
    ],
    engineeringChallenges: [
      "Designing bidirectional sync between IndexedDB and PostgreSQL",
      "Building a performant SVG heatmap with 365-day data rendering",
      "Implementing a scalable achievement and progress tracking system",
    ],
    impactMetrics: [
      { value: "100+", label: "Daily Puzzles" },
      { value: "Real-time", label: "Progress Sync" },
      { value: "Offline", label: "First Architecture" },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "IndexedDB", "REST APIs"],
    github: "https://github.com/devashish588/Logic_looper",
    liveUrl: "https://logic-looper-nine.vercel.app/",
    accentColor: "blue",
    accentClasses: {
      text: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      gradient: "from-blue-500 to-cyan-500",
    },
    icon: Code2,
  },
  {
    title: "AI Document Search",
    category: "AI Engineering",
    overview:
      "A production-grade RAG-powered document search system enabling semantic retrieval across document collections. Built with a modular pipeline architecture supporting multi-model orchestration, vector database workflows, and sub-200ms search latency.",
    architectureHighlights: [
      "Modular RAG pipeline with LangChain orchestration",
      "HuggingFace embedding models for vector generation",
      "ChromaDB for efficient vector storage & retrieval",
      "FastAPI backend with async document ingestion",
    ],
    engineeringChallenges: [
      "Optimizing vector search latency below 200ms at scale",
      "Building a document ingestion pipeline handling 50+ docs/min",
      "Multi-model orchestration for context-aware retrieval",
    ],
    impactMetrics: [
      { value: "<200ms", label: "Search Latency" },
      { value: "50+", label: "Docs/Min Ingested" },
      { value: "Semantic", label: "Search Quality" },
    ],
    technologies: ["FastAPI", "LangChain", "HuggingFace", "ChromaDB", "Streamlit"],
    github: "https://github.com/devashish588/AI_Document_Search",
    accentColor: "violet",
    accentClasses: {
      text: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-200",
      gradient: "from-violet-500 to-purple-500",
    },
    icon: Brain,
  },
  {
    title: "Customer Segmentation System",
    category: "Data Science",
    overview:
      "An end-to-end customer analytics platform processing 500K+ transactions to identify customer segments, predict churn, and surface revenue opportunities worth ₹8.9M. Combines RFM analysis with K-Means clustering for actionable business intelligence.",
    architectureHighlights: [
      "K-Means clustering engine for automated segmentation",
      "RFM (Recency, Frequency, Monetary) scoring pipeline",
      "ML-based churn prediction with 87% accuracy",
      "Interactive Django analytics dashboard",
    ],
    engineeringChallenges: [
      "Processing 500K+ transactions with efficient feature engineering",
      "Balancing cluster granularity vs. business actionability",
      "Building real-time analytics dashboard for non-technical users",
    ],
    impactMetrics: [
      { value: "500K+", label: "Transactions" },
      { value: "87%", label: "Model Accuracy" },
      { value: "₹8.9M", label: "Revenue Insights" },
    ],
    technologies: ["Django", "Scikit-Learn", "K-Means", "RFM", "Pandas"],
    github: "https://github.com/devashish588/Customer_Segmentation_System",
    accentColor: "cyan",
    accentClasses: {
      text: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-200",
      gradient: "from-cyan-500 to-teal-500",
    },
    icon: BarChart3,
  },
]

interface OtherProject {
  title: string
  description: string
  technologies: string[]
  github: string
  category: string
  image?: string
}

const otherProjects: OtherProject[] = [
  {
    title: "Airbnb Data Analysis",
    description:
      "Built a Random Forest price predictor achieving R²=0.78. Performed EDA on 50K+ listings and designed an ETL pipeline for datasets up to 100MB.",
    technologies: ["Python", "Random Forest", "EDA", "ETL"],
    github: "https://github.com/devashish588/Airbnb_Analysis",
    category: "Data Science",
    image: "/images/airbnb-analytics.png",
  },
  {
    title: "Predictive Maintenance System",
    description:
      "NASA turbofan engine failure prediction system using sensor data. Random Forest model for proactive maintenance forecasting, reducing downtime by 15%.",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    github: "https://github.com/devashish588/Predictive_Maintenance_using-Sensor-Data",
    category: "Machine Learning",
    image: "/images/PMUSD.jpg",
  },
  {
    title: "Big Data Analysis — Hadoop",
    description:
      "Processed 5GB+ datasets using HDFS and MapReduce. Queried structured data with Hive and visualized KPIs in Tableau for business intelligence.",
    technologies: ["Hadoop", "Python", "Hive", "Tableau"],
    github: "https://github.com/devashish588/hadoop-big-data-analysis",
    category: "Data Engineering",
    image: "/images/hadoop.jpg",
  },
  {
    title: "Twitter Sentiment Analysis",
    description:
      "Sentiment analysis ML pipeline on Twitter data with text preprocessing, feature engineering, and model optimization for emotion detection.",
    technologies: ["Python", "Scikit-learn", "NLTK", "Pandas"],
    github: "https://github.com/devashish588/Twitter-sentiment-analysis",
    category: "Machine Learning",
    image: "/images/twitter.png",
  },
  {
    title: "RFID Attendance System",
    description:
      "Real-time IoT attendance system using Arduino and RFID technology with database integration for automated record-keeping.",
    technologies: ["Arduino", "C++", "RFID", "MySQL"],
    github: "https://github.com/devashish588/Automated-Attendance-System-Using-RFID",
    category: "IoT Development",
    image: "/images/rfid-attendance-system.jpg",
  },
  {
    title: "Data Visualization Dashboard",
    description:
      "Interactive Power BI dashboards for PwC's virtual internship displaying key performance indicators and business insights.",
    technologies: ["Power BI", "Excel", "DAX", "SQL"],
    github: "https://github.com/devashish588/Sales-Trend-Analysis-SQL",
    category: "Data Analytics",
    image: "/images/power-bi-dashboard-enhanced.png",
  },
  {
    title: "Full Stack Web Application",
    description:
      "Dynamic responsive websites with user authentication, content management, and comprehensive backend support.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
    github: "https://github.com/devashish588/fullstack-web-app",
    category: "Web Development",
    image: "/images/Portfolio.jpg",
  },
  {
    title: "Smart Home IoT System",
    description:
      "Integrated smart home system using ESP32 with mobile app for remote monitoring and control of lighting, temperature, and security.",
    technologies: ["ESP32", "Arduino", "React Native", "Firebase"],
    github: "https://github.com/devashish588/smart-home-iot",
    category: "IoT Development",
    image: "/images/HAS.png",
  },
]

// ============================================================
// SPOTLIGHT CARD (Taskerzzz)
// ============================================================

function SpotlightCard() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty("--mouse-x", `${x}%`)
    e.currentTarget.style.setProperty("--mouse-y", `${y}%`)
  }, [])

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className="mb-20"
    >
      <div className="gradient-border animate-glow-border">
        <div
          className="spotlight-card bg-white p-8 md:p-12 rounded-3xl"
          onMouseMove={handleMouseMove}
        >
          {/* Header */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 text-sm font-medium font-outfit">
              <span className="w-2 h-2 rounded-full bg-emerald-500 status-pulse" />
              Currently Building
            </span>
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 text-xs font-jetbrains-mono">
              2024 — Present
            </span>
          </div>

          {/* Title & Description */}
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-4">
              <Rocket className="w-8 h-8 text-indigo-600" />
              <h3 className="text-3xl md:text-4xl font-black font-outfit gradient-text-primary tracking-tight">
                {spotlightProject.title}
              </h3>
            </div>
            <p className="text-lg text-muted-foreground font-outfit font-medium mb-3">
              {spotlightProject.subtitle}
            </p>
            <p className="text-muted-foreground font-inter leading-relaxed max-w-3xl">
              {spotlightProject.description}
            </p>
          </div>

          {/* Feature Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10"
          >
            {spotlightProject.features.map((feature, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="group p-4 rounded-xl bg-slate-50 border border-slate-200/60 hover:border-indigo-200 transition-all duration-300 hover:shadow-md"
              >
                <feature.icon className="w-5 h-5 text-indigo-600 mb-2 group-hover:scale-110 transition-transform" />
                <h4 className="text-sm font-semibold font-outfit text-foreground mb-1">
                  {feature.title}
                </h4>
                <p className="text-xs text-muted-foreground font-inter">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Roadmap */}
          <div className="mb-10">
            <h4 className="text-sm font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-4">
              Development Roadmap
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {spotlightProject.roadmap.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    item.status === "completed"
                      ? "bg-emerald-50 border-emerald-200"
                      : item.status === "in-progress"
                      ? "bg-indigo-50 border-indigo-200"
                      : "bg-slate-50 border-slate-200/60"
                  }`}
                >
                  <span className="text-xs font-jetbrains-mono text-muted-foreground block mb-1">
                    {item.phase}
                  </span>
                  <span className="text-sm font-outfit font-medium text-foreground block mb-2">
                    {item.title}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      item.status === "completed"
                        ? "text-emerald-600"
                        : item.status === "in-progress"
                        ? "text-indigo-600"
                        : "text-muted-foreground"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.status === "completed"
                          ? "bg-emerald-500"
                          : item.status === "in-progress"
                          ? "bg-indigo-500 status-pulse"
                          : "bg-slate-400"
                      }`}
                    />
                    {item.status === "completed" ? "Completed" : item.status === "in-progress" ? "In Progress" : "Planned"}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Stack + Links */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {spotlightProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium font-outfit rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a
                href={spotlightProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-outfit font-bold text-sm hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 hover:scale-105"
              >
                <ExternalLink size={16} />
                Live Demo
                <ArrowUpRight size={14} />
              </a>
              <a
                href={spotlightProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-foreground font-outfit font-semibold text-sm hover:border-indigo-200 hover:bg-indigo-50 transition-all duration-300"
              >
                <Github size={16} />
                Source
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============================================================
// FEATURED PROJECT CARD (Text-only — no images)
// ============================================================

function FeaturedProjectCard({
  project,
  index,
}: {
  project: FeaturedProject
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className="group rounded-2xl border border-border/60 bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-500 overflow-hidden mb-8"
    >
      <div className="p-8 md:p-10">
        {/* Category Badge */}
        <div className="flex items-center gap-3 mb-6">
          <project.icon className={`w-5 h-5 ${project.accentClasses.text}`} />
          <span
            className={`px-3 py-1 text-xs font-medium font-outfit rounded-full ${project.accentClasses.bg} ${project.accentClasses.text} border ${project.accentClasses.border}`}
          >
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold font-outfit text-foreground mb-4 tracking-tight group-hover:text-indigo-600 transition-colors duration-300">
          {project.title}
        </h3>

        {/* Overview */}
        <p className="text-muted-foreground font-inter leading-relaxed mb-6 text-sm md:text-base max-w-4xl">
          {project.overview}
        </p>

        {/* Two-column: Architecture + Challenges */}
        <div className="grid md:grid-cols-2 gap-8 mb-6">
          {/* Architecture Highlights */}
          <div>
            <h4 className="text-xs font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-3">
              Architecture Highlights
            </h4>
            <ul className="space-y-2">
              {project.architectureHighlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <span
                    className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-r ${project.accentClasses.gradient}`}
                  />
                  <span className="text-foreground/80 font-inter">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Challenges */}
          <div>
            <h4 className="text-xs font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-3">
              Engineering Challenges
            </h4>
            <ul className="space-y-2">
              {project.engineeringChallenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <Target
                    className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${project.accentClasses.text}`}
                  />
                  <span className="text-muted-foreground font-inter">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.impactMetrics.map((metric, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl ${project.accentClasses.bg} border ${project.accentClasses.border}`}
            >
              <span
                className={`text-lg font-bold font-outfit ${project.accentClasses.text} block`}
              >
                {metric.value}
              </span>
              <span className="text-xs text-muted-foreground font-inter">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium font-outfit rounded-full bg-slate-100 text-foreground/70 border border-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl font-outfit font-semibold text-sm bg-gradient-to-r ${project.accentClasses.gradient} text-white hover:shadow-lg transition-all duration-300 hover:scale-105`}
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl font-outfit font-semibold text-sm border ${project.accentClasses.border} ${project.accentClasses.text} hover:${project.accentClasses.bg} transition-all duration-300`}
          >
            <Github size={16} />
            Source Code
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

// ============================================================
// COMPACT PROJECT CARD
// ============================================================

function CompactProjectCard({
  project,
  index,
}: {
  project: OtherProject
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group professional-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-indigo-50 transition-all duration-500"
    >
      {/* Image header */}
      {project.image && (
        <div className="relative h-40 overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <span className="text-xs font-medium font-outfit text-indigo-600 mb-2 block">
          {project.category}
        </span>

        <h3 className="text-lg font-bold font-outfit text-foreground mb-2 group-hover:text-indigo-600 transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground font-inter leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[11px] font-medium font-outfit rounded-full bg-slate-100 text-muted-foreground border border-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-outfit font-medium text-muted-foreground hover:text-indigo-600 transition-colors duration-300"
        >
          <Github size={14} />
          <span>View Source</span>
          <ArrowUpRight size={12} />
        </a>
      </div>
    </motion.article>
  )
}

// ============================================================
// MAIN PROJECTS COMPONENT
// ============================================================

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-6"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="section-number block mb-4">04 / Featured Work</span>
          <h2
            id="projects-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            Projects
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl leading-relaxed">
            Production-grade systems spanning AI engineering, full-stack
            development, and data science — each solving real-world problems
            with scalable architecture.
          </p>
        </motion.div>

        {/* Spotlight: Taskerzzz */}
        <SpotlightCard />

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-sm font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-8">
            Featured Case Studies
          </h3>

          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold font-outfit text-muted-foreground uppercase tracking-wider mb-8">
            More Projects
          </h3>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <CompactProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
