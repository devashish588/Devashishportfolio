"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const initLines = [
  { text: "> initializing portfolio...", delay: 0 },
  { text: "> loading modules...", delay: 600 },
  { text: "> compiling components...", delay: 1200 },
  { text: "> connecting systems...", delay: 1800 },
  { text: "> ready.", delay: 2400 },
]

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    initLines.forEach((_, index) => {
      setTimeout(() => {
        setVisibleLines(index + 1)
      }, initLines[index].delay)
    })
  }, [])

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="absolute inset-0 dot-grid-bg opacity-30" />

      <div className="text-center max-w-lg mx-auto px-6 relative z-10">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-black font-outfit gradient-text-primary tracking-tighter leading-none mb-2">
            DEVASHISH
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 bg-gradient-to-r from-aura-indigo to-dill-green mx-auto rounded-full mb-2"
          />
          <h2 className="text-2xl md:text-3xl font-bold font-outfit text-foreground tracking-wide">
            BOSE
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-sm text-muted-foreground mt-3 font-outfit"
          >
            AI Engineer & Full Stack Developer
          </motion.p>
        </motion.div>

        {/* Terminal init lines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="text-left bg-card/40 backdrop-blur-sm border border-border/20 rounded-xl p-4 mb-8 font-jetbrains-mono text-xs"
        >
          {initLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={index < visibleLines ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.3 }}
              className={`${
                index < visibleLines ? "" : "invisible"
              } ${
                line.text === "> ready."
                  ? "text-emerald-400 font-bold"
                  : "text-muted-foreground"
              } leading-relaxed`}
            >
              {line.text}
            </motion.div>
          ))}
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.3 }}
          className="space-y-3"
        >
          <div className="w-64 h-0.5 bg-muted rounded-full mx-auto overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <span className="text-indigo-600 dark:text-indigo-400 text-sm font-jetbrains-mono font-bold">
            {Math.round(progress)}%
          </span>
        </motion.div>
      </div>
    </div>
  )
}
