"use client"

import { useRef, useEffect, useState } from "react"
import {
  FileText,
  Zap,
  Database,
  Target,
  TrendingUp,
  Activity,
} from "lucide-react"
import { motion, useInView } from "framer-motion"

// ============================================================
// ANIMATED COUNTER HOOK
// ============================================================

function useAnimatedCounter(
  end: number,
  duration: number = 2000,
  startAnimation: boolean = false,
  isDecimal: boolean = false
) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!startAnimation) return

    let startTime: number | null = null
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * end

      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, startAnimation, isDecimal])

  return count
}

// ============================================================
// DATA
// ============================================================

interface Metric {
  value: number
  prefix: string
  suffix: string
  label: string
  description: string
  icon: typeof FileText
  isDecimal?: boolean
  gradient: string
  iconColor: string
  bgColor: string
  borderColor: string
}

const metrics: Metric[] = [
  {
    value: 50,
    prefix: "",
    suffix: "+",
    label: "Docs/Min",
    description: "Document processing speed in RAG pipeline",
    icon: FileText,
    gradient: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
  },
  {
    value: 200,
    prefix: "<",
    suffix: "ms",
    label: "Latency",
    description: "Semantic search response time",
    icon: Zap,
    gradient: "from-amber-500 to-orange-500",
    iconColor: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
  },
  {
    value: 500,
    prefix: "",
    suffix: "K+",
    label: "Transactions",
    description: "Data points analyzed for segmentation",
    icon: Database,
    gradient: "from-emerald-500 to-green-500",
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
  {
    value: 87,
    prefix: "",
    suffix: "%",
    label: "Accuracy",
    description: "ML model prediction accuracy",
    icon: Target,
    gradient: "from-violet-500 to-purple-500",
    iconColor: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    value: 8.9,
    prefix: "₹",
    suffix: "M",
    label: "Revenue",
    description: "Opportunities identified via analytics",
    icon: TrendingUp,
    isDecimal: true,
    gradient: "from-rose-500 to-pink-500",
    iconColor: "text-rose-400",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20",
  },
  {
    value: 60,
    prefix: "",
    suffix: "%",
    label: "Engagement",
    description: "User engagement increase achieved",
    icon: Activity,
    gradient: "from-teal-500 to-cyan-500",
    iconColor: "text-teal-400",
    bgColor: "bg-teal-500/10",
    borderColor: "border-teal-500/20",
  },
]

// ============================================================
// METRIC CARD
// ============================================================

function MetricCard({ metric, index }: { metric: Metric; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const count = useAnimatedCounter(metric.value, 2000, isInView, metric.isDecimal)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group stat-card rounded-2xl p-6 hover:border-aura-indigo/30 transition-all duration-500 hover:shadow-lg hover:shadow-aura-indigo/5"
    >
      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl ${metric.bgColor} border ${metric.borderColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <metric.icon className={`w-5 h-5 ${metric.iconColor}`} />
      </div>

      {/* Value */}
      <div className="mb-2">
        <span className={`text-3xl md:text-4xl font-black font-outfit bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent`}>
          {metric.prefix}
          {metric.isDecimal ? count.toFixed(1) : count}
          {metric.suffix}
        </span>
      </div>

      {/* Label */}
      <h3 className="text-base font-bold font-outfit text-foreground mb-1">
        {metric.label}
      </h3>

      {/* Description */}
      <p className="text-xs text-muted-foreground font-inter leading-relaxed">
        {metric.description}
      </p>

      {/* Decorative gradient line */}
      <div
        className={`h-0.5 w-12 rounded-full bg-gradient-to-r ${metric.gradient} mt-4 group-hover:w-full transition-all duration-500`}
      />
    </motion.div>
  )
}

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function Metrics() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="metrics" className="py-24 px-6" aria-labelledby="metrics-heading">
      <div className="max-w-7xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="section-number block mb-4">05 / Impact</span>
          <h2
            id="metrics-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            Metrics & Impact
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl leading-relaxed">
            Measurable outcomes from production systems — real numbers from
            real projects that demonstrate engineering depth and business impact.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
