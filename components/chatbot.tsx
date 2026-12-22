"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, X, MessageCircle, Sparkles } from "lucide-react"
import ChatMarkdown from "@/components/chat-markdown"

// ============================================================
// CONFIGURATION
// ============================================================

const API_URL = process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8000"
const CONTACT_EMAIL = "bosedevashish7@gmail.com"

const SUGGESTIONS = [
  "Who is Devashish?",
  "What projects has he built?",
  "What's his tech stack?",
  "Tell me about his experience",
]

// The backend runs on a free host that sleeps when idle; a cold start can take ~30–60s.
const HEALTH_TIMEOUT_MS = 5000
const WAKE_POLL_INTERVAL_MS = 5000
const WAKE_MAX_WAIT_MS = 75000

// ============================================================
// TYPES
// ============================================================

interface Message {
  id: string
  role: "user" | "bot"
  content: string
  timestamp: Date
}

type ServerStatus = "checking" | "online" | "waking" | "offline"

const STATUS_UI: Record<ServerStatus, { label: string; dot: string }> = {
  checking: { label: "connecting…", dot: "bg-muted-foreground/60" },
  online: { label: "online", dot: "bg-dill-green status-pulse" },
  waking: { label: "waking up…", dot: "bg-amber-500 status-pulse" },
  offline: { label: "offline", dot: "bg-red-500" },
}

async function pingHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/health`, {
      signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
      cache: "no-store",
    })
    return res.ok
  } catch {
    return false
  }
}

// ============================================================
// CHATBOT COMPONENT
// ============================================================

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      content:
        "Hey! I'm Devashish's AI assistant. Ask me anything about his skills, projects, or experience.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<ServerStatus>("checking")
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const abortControllerRef = useRef<AbortController | null>(null)
  const wakeStartedRef = useRef(false)

  // ---- Server warm-up ----
  // Ping once shortly after page load so a sleeping server starts waking
  // before the visitor opens the chat; keep polling while it boots.
  const wakeServer = useCallback(async () => {
    if (wakeStartedRef.current) return
    wakeStartedRef.current = true
    const started = Date.now()
    if (await pingHealth()) {
      setStatus("online")
      return
    }
    setStatus("waking")
    while (Date.now() - started < WAKE_MAX_WAIT_MS) {
      await new Promise((r) => setTimeout(r, WAKE_POLL_INTERVAL_MS))
      if (await pingHealth()) {
        setStatus("online")
        return
      }
    }
    setStatus("offline")
    wakeStartedRef.current = false // allow a retry on the next attempt
  }, [])

  useEffect(() => {
    const timer = setTimeout(wakeServer, 1500)
    return () => clearTimeout(timer)
  }, [wakeServer])

  // Focus input when panel opens; retry waking if we previously gave up
  useEffect(() => {
    if (!isOpen) return
    if (status === "offline") wakeServer()
    const timer = setTimeout(() => inputRef.current?.focus(), 300)
    return () => clearTimeout(timer)
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Bring a just-sent question to the top of the panel so the answer streams
  // in below it (without chasing the bottom while the visitor reads).
  const scrollMessageToTop = (id: string) => {
    requestAnimationFrame(() => {
      const container = scrollRef.current
      const el = container?.querySelector<HTMLElement>(`[data-message-id="${id}"]`)
      if (container && el) {
        container.scrollTo({ top: el.offsetTop - 12, behavior: "smooth" })
      }
    })
  }

  // Send message — streaming (SSE) with fallback to non-streaming
  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    }
    const botId = `bot-${Date.now()}`

    setMessages((prev) => [
      ...prev,
      userMsg,
      // Empty assistant message for progressive rendering (shows typing dots until text arrives)
      { id: botId, role: "bot", content: "", timestamp: new Date() },
    ])
    setInput("")
    setIsLoading(true)
    scrollMessageToTop(userMsg.id)

    const abortController = new AbortController()
    abortControllerRef.current = abortController

    const updateBotMessage = (content: string) => {
      setMessages((prev) => prev.map((m) => (m.id === botId ? { ...m, content } : m)))
    }

    try {
      const res = await fetch(`${API_URL}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
        signal: abortController.signal,
      })

      if (!res.ok || !res.body) {
        throw new Error(`HTTP ${res.status}`)
      }
      setStatus("online")

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""
      let fullText = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        // Parse SSE events
        const events = buffer.split("\n\n")
        buffer = events.pop() || ""
        for (const eventBlock of events) {
          if (!eventBlock.trim()) continue
          let eventType = "message"
          let dataStr = ""
          for (const line of eventBlock.split("\n")) {
            if (line.startsWith("event:")) eventType = line.slice(6).trim()
            else if (line.startsWith("data:")) dataStr = line.slice(5).trim()
          }

          let data: { text?: string; message?: string } | null = null
          try {
            data = JSON.parse(dataStr)
          } catch {
            data = null
          }

          if (eventType === "chunk") {
            fullText += data?.text ?? dataStr
            updateBotMessage(fullText)
          } else if (eventType === "error") {
            throw new Error(data?.message || "Stream error")
          }
          // "start" and "done" are informational
        }
      }

      if (!fullText) throw new Error("No content streamed")
      updateBotMessage(fullText)
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        updateBotMessage("Response cancelled.")
      } else {
        // Fallback to non-streaming /chat
        try {
          const fallbackRes = await fetch(`${API_URL}/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: trimmed }),
          })
          if (!fallbackRes.ok) throw new Error(`HTTP ${fallbackRes.status}`)
          const data = await fallbackRes.json()
          setStatus("online")
          updateBotMessage(data.response || "I couldn't process that. Please try again.")
        } catch {
          const waking = status === "waking" || status === "checking"
          if (!waking) setStatus("offline")
          updateBotMessage(
            waking
              ? "I'm still waking up (the server sleeps when idle). Please try again in about 30 seconds."
              : `I can't reach the server right now. Please try again later, or email Devashish at ${CONTACT_EMAIL}.`
          )
        }
      }
    } finally {
      setIsLoading(false)
      abortControllerRef.current = null
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const statusUi = STATUS_UI[status]

  return (
    <>
      {/* ===== FLOATING ACTION BUTTON ===== */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={() => setIsOpen(true)}
            className="chatbot-fab fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 group bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-indigo-200 dark:hover:shadow-indigo-900/40"
            style={{
              boxShadow: "0 4px 20px hsla(248, 58%, 55%, 0.35)",
            }}
            aria-label="Open chat assistant"
            id="chatbot-fab"
          >
            <MessageCircle size={22} className="text-white" />

            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-aura-indigo" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ===== CHAT PANEL ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="chatbot-panel fixed bottom-6 right-6 z-50 w-[400px] max-w-[calc(100vw-48px)] rounded-2xl overflow-hidden border border-border/40 shadow-2xl flex flex-col bg-card/95 backdrop-blur-xl"
            style={{
              height: "520px",
              maxHeight: "calc(100vh - 48px)",
              boxShadow:
                "0 25px 60px rgba(0, 0, 0, 0.15), 0 0 40px hsla(248, 58%, 55%, 0.06)",
            }}
            id="chatbot-panel"
            role="dialog"
            aria-label="Chat with Devashish's AI assistant"
          >
            {/* ---- HEADER ---- */}
            <div className="chatbot-header flex items-center justify-between px-4 py-3 border-b border-border/30 select-none bg-card">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>

                <div>
                  <span className="text-sm font-outfit font-bold text-foreground block leading-tight">
                    Devashish AI
                  </span>
                  <span
                    className="text-[10px] font-jetbrains-mono text-muted-foreground flex items-center gap-1"
                    aria-live="polite"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full inline-block ${statusUi.dot}`} />
                    {statusUi.label}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted/50 transition-colors"
                aria-label="Close chat panel"
              >
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* ---- MESSAGES ---- */}
            <div
              ref={scrollRef}
              className="chatbot-messages relative flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-background/50"
              aria-live="polite"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  data-message-id={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "bot" ? (
                    <div className="max-w-[85%]">
                      {msg.content ? (
                        <div className="text-sm font-inter leading-relaxed rounded-xl rounded-tl-sm px-3.5 py-2.5 bg-muted/40 border border-border/30 text-foreground">
                          <ChatMarkdown content={msg.content} />
                        </div>
                      ) : (
                        <div
                          className="flex items-center gap-1.5 rounded-xl rounded-tl-sm px-3.5 py-3 bg-muted/40 border border-border/30"
                          aria-label="Assistant is typing"
                        >
                          <span className="chatbot-typing-dot" />
                          <span className="chatbot-typing-dot" style={{ animationDelay: "200ms" }} />
                          <span className="chatbot-typing-dot" style={{ animationDelay: "400ms" }} />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="max-w-[85%]">
                      <div className="text-sm font-inter leading-relaxed whitespace-pre-wrap rounded-xl rounded-tr-sm px-3.5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
                        {msg.content}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* ---- SUGGESTION CHIPS ---- */}
            {messages.length <= 1 && !isLoading && (
              <div className="px-4 py-2.5 flex flex-wrap gap-2 border-t border-border/20 bg-card/50">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    className="chatbot-chip text-xs font-outfit font-medium px-3 py-1.5 rounded-lg text-aura-indigo bg-aura-indigo/5 border border-aura-indigo/15 hover:bg-aura-indigo/10 hover:border-aura-indigo/30 transition-all duration-200 hover:scale-[1.03]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* ---- INPUT AREA ---- */}
            <div className="chatbot-input-area px-4 py-3 border-t border-border/30 flex items-center gap-2 bg-card">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Devashish..."
                disabled={isLoading}
                maxLength={500}
                className="flex-1 bg-muted/20 border border-border/30 rounded-xl px-3.5 py-2.5 text-sm font-inter text-foreground outline-none placeholder:text-muted-foreground/50 focus:border-aura-indigo/50 focus:ring-2 focus:ring-aura-indigo/10 transition-all duration-300 disabled:opacity-50"
                id="chatbot-input"
                aria-label="Message"
                autoComplete="off"
              />

              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white transition-all duration-200 disabled:opacity-30 hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900/30 hover:scale-105"
                aria-label="Send message"
                id="chatbot-send"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
