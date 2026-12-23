"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Brain, Rocket, Lightbulb, Layers } from "lucide-react"

// ============================================================
// DATA
// ============================================================

const highlights = [
  {
    icon: Rocket,
    title: "Engineering Journey",
    description:
      "B.Tech IoT → AI Engineer pivot. Transitioned from hardware systems to building production AI pipelines and full-stack applications.",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    border: "border-blue-200 dark:border-blue-500/20",
  },
  {
    icon: Brain,
    title: "AI & LLM Focus",
    description:
      "Hands-on with RLHF, SFT, RAG pipelines, and LLM post-training. Building systems that make AI useful in production.",
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    border: "border-violet-200 dark:border-violet-500/20",
  },
  {
    icon: Lightbulb,
    title: "Product Mindset",
    description:
      "Building real products, not just projects. Every system designed with user experience, scalability, and business impact in mind.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    border: "border-amber-200 dark:border-amber-500/20",
  },
  {
    icon: Layers,
    title: "System Design",
    description:
      "Scalable backends, data pipelines, and modular architectures. Thinking in systems, not scripts.",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    border: "border-emerald-200 dark:border-emerald-500/20",
  },
]

// ============================================================
// COMPONENT
// ============================================================

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      className="min-h-screen py-24 px-6"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="section-number block mb-4">01 / About</span>
          <h2
            id="about-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            About Me
          </h2>
        </motion.div>

        {/* Content Grid: Photo + Text */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start mb-20">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative group">
              <div
                className="absolute inset-0 bg-gradient-to-r from-aura-indigo via-dill-green to-butter-yellow rounded-2xl blur-xl opacity-15 group-hover:opacity-25 transition-opacity duration-500"
                aria-hidden="true"
              />
              <Image
                src="/images/devashish-profile.jpg"
                alt="Devashish Bose — AI/LLM Engineer"
                width={400}
                height={400}
                className="relative z-10 rounded-2xl border border-border/30 object-cover w-full shadow-2xl"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 400px"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-3 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold font-outfit text-foreground tracking-tight">
              AI/LLM Engineer & Python Backend Developer
            </h3>

            <div className="space-y-4 text-muted-foreground font-inter leading-relaxed">
              <p className="text-base md:text-lg">
                I&apos;m an AI/LLM engineer finishing a B.Tech in Internet of
                Things at Madhav Institute of Technology and Science (MITS,
                Gwalior, 2026), currently an{" "}
                <span className="text-foreground font-medium">
                  AI SDE Intern at MedaVida
                </span>
                . I build Python backends for LLM apps — hybrid RAG, LangGraph
                agents, OCR pipelines, and concurrency-safe APIs — with a
                consistent focus on measurable, production-ready results.
              </p>

              <p>
                My work spans{" "}
                <span className="text-aura-indigo font-medium">
                  LLM post-training (RLHF, SFT)
                </span>
                , retrieval evaluation, and full-stack platforms. I&apos;ve lifted
                RAG Recall@1 from 0.78 to 0.90 with hybrid retrieval and
                reranking, built agent pipelines backed by 1,000+ tests, and
                shipped production applications handling real user traffic.
              </p>

              <p>
                I approach engineering with a{" "}
                <span className="text-foreground font-medium">
                  product mindset
                </span>{" "}
                — every system I build is designed for real users, with a focus on
                scalable architecture, clean code, and measurable impact. Whether
                it&apos;s a RAG pipeline or a React application, I care about the
                craft as much as the outcome.
              </p>

              <p>
                Beyond code, I bring leadership experience as Social Media Head
                of the Science Club at MITS, and discipline from competitive
                football — traits that shape how I collaborate, ship, and iterate
                on products.
              </p>
            </div>

            {/* Contact quick links */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:bosedevashish7@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/20 border border-border/30 text-sm font-outfit text-muted-foreground hover:text-aura-indigo hover:border-aura-indigo/30 transition-all duration-300"
              >
                bosedevashish7@gmail.com
              </a>
              <a
                href="tel:+919109264397"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/20 border border-border/30 text-sm font-outfit text-muted-foreground hover:text-aura-indigo hover:border-aura-indigo/30 transition-all duration-300"
              >
                +91 91092 64397
              </a>
            </div>

            {/* Education & Location — below contact */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-white dark:bg-card border border-border/50 shadow-sm">
                <span className="text-xs font-outfit font-semibold text-indigo-600 dark:text-indigo-400 block mb-1">
                  Education
                </span>
                <span className="text-sm font-outfit font-bold text-foreground block">
                  B.Tech in IoT
                </span>
                <span className="text-xs text-muted-foreground block">
                  MITS, RGPV Gwalior
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-1 block">
                  CGPA: 7.44 · recent 8.4
                </span>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-card border border-border/50 shadow-sm">
                <span className="text-xs font-outfit font-semibold text-emerald-600 dark:text-emerald-400 block mb-1">
                  Location
                </span>
                <span className="text-sm font-outfit font-bold text-foreground block">
                  India (Remote)
                </span>
                <span className="text-xs text-muted-foreground">
                  Based in Gwalior, MP
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="group p-6 rounded-2xl bg-card/30 border border-border/30 hover:border-aura-indigo/20 transition-all duration-500"
            >
              <div
                className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <h4 className="text-base font-bold font-outfit text-foreground mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-muted-foreground font-inter leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
