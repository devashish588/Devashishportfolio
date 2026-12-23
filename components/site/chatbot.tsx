"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type React from "react"
import { EMAIL } from "@/lib/site-data"
import { site } from "@/lib/site-bridge"
import { GREETING, GUARD, guard, maskPII, quickAnswer, redactReply, type Part } from "@/lib/chat-guard"
import ChatText from "./chat-text"

const API_URL = process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8000"

// The backend runs on a free host that sleeps when idle; a cold start can take ~30–60s.
const HEALTH_TIMEOUT_MS = 5000
const WAKE_POLL_MS = 5000
const WAKE_MAX_MS = 75000

const SUGGESTIONS = ["What is he working on now?", "What has he built?", "What is his stack?", "Is he open to roles?"]

type Status = "checking" | "online" | "waking" | "offline"
const STATUS_LABEL: Record<Status, string> = { checking: "Connecting…", online: "Online", waking: "Waking up…", offline: "Offline" }

interface Msg {
  id: number
  role: "u" | "a"
  text?: string // model reply (markdown) or the visitor's question
  parts?: Part[] // local answer with page links, typed out
  shown?: number
  done: boolean
}

async function pingHealth() {
  try {
    const res = await fetch(`${API_URL}/health`, { signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS), cache: "no-store" })
    return res.ok
  } catch {
    return false
  }
}

const partsLen = (parts: Part[]) => parts.reduce((a, p) => a + (typeof p === "string" ? p : p[0]).length, 0)

/** Opens a link from inside an answer: hop to a section, open a project, or copy the email. */
function act(target: string, close: () => void) {
  const [k, v] = target.split(":")
  if (k === "c") return site.copyEmail()
  if (innerWidth < 760) close()
  if (k === "s") site.hop(v)
  else site.openProject(+v)
}

function PartsView({ parts, shown, onAct }: { parts: Part[]; shown: number; onAct: (t: string) => void }) {
  let left = shown
  const out: React.ReactNode[] = []
  parts.forEach((p, i) => {
    if (left <= 0) return
    if (typeof p === "string") {
      out.push(p.slice(0, left))
      left -= p.length
    } else {
      const full = left >= p[0].length
      out.push(
        <button key={i} type="button" className="clink" onClick={full ? () => onAct(p[1]) : undefined}>
          {p[0].slice(0, left)}
        </button>,
      )
      left -= p[0].length
    }
  })
  return <>{out}</>
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [fab, setFab] = useState(false)
  const [tease, setTease] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<Status>("checking")
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const wakingRef = useRef(false)
  const openRef = useRef(false)
  const idRef = useRef(0)
  const statusRef = useRef<Status>("checking")
  statusRef.current = status
  openRef.current = open

  const close = useCallback(() => setOpen(false), [])
  const onAct = useCallback((t: string) => act(t, close), [close])

  // ---- server warm-up: start waking a sleeping server soon after page load
  const wake = useCallback(async () => {
    if (wakingRef.current) return
    wakingRef.current = true
    const started = Date.now()
    if (await pingHealth()) return setStatus("online")
    setStatus("waking")
    while (Date.now() - started < WAKE_MAX_MS) {
      await new Promise((r) => setTimeout(r, WAKE_POLL_MS))
      if (await pingHealth()) return setStatus("online")
    }
    setStatus("offline")
    wakingRef.current = false
  }, [])

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("fm")
    const t1 = setTimeout(wake, 1500)
    const t2 = setTimeout(() => setFab(true), rm ? 0 : 900)
    const t3 = setTimeout(() => !openRef.current && setTease(true), rm ? 400 : 2800)
    const t4 = setTimeout(() => setTease(false), 12000)
    site.openChat = (v) => setOpen(v)
    site.isChatOpen = () => openRef.current
    site.hideTease = () => setTease(false)
    return () => {
      ;[t1, t2, t3, t4].forEach(clearTimeout)
      abortRef.current?.abort()
      site.openChat = () => {}
      site.isChatOpen = () => false
      site.hideTease = () => {}
    }
  }, [wake])

  const add = (m: Omit<Msg, "id">) => {
    const id = ++idRef.current
    setMsgs((xs) => [...xs, { ...m, id }])
    return id
  }
  const patch = (id: number, p: Partial<Msg>) => setMsgs((xs) => xs.map((m) => (m.id === id ? { ...m, ...p } : m)))

  /** Types out a local answer (with page links) the way the preview did. */
  const typeOut = (parts: Part[]) => {
    const id = add({ role: "a", parts, shown: 0, done: false })
    const total = partsLen(parts)
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let n = 0
    const tick = () => {
      n = Math.min(total, n + 2 + Math.floor(Math.random() * 3))
      patch(id, { shown: n, done: n >= total })
      if (n < total) setTimeout(tick, rm ? 0 : 20)
      else setBusy(false)
    }
    setTimeout(tick, rm ? 0 : 420)
  }

  // open: greet once, focus the input, retry waking if we gave up
  useEffect(() => {
    if (!open) return
    setTease(false)
    if (!msgs.length) {
      setBusy(true)
      typeOut(GREETING)
    }
    if (statusRef.current === "offline") wake()
    const t = setTimeout(() => inputRef.current?.focus(), 300)
    return () => clearTimeout(t)
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps

  // Follow a new answer only until the question that started it reaches the top of the
  // log, so a long reply is read from its first line instead of being scrolled past.
  // Stops following as soon as the visitor scrolls the log themselves.
  const autoTop = useRef<number | null>(null)
  const lastQ = useRef(0)
  useEffect(() => {
    const el = logRef.current
    if (!el) return
    const qs = el.querySelectorAll<HTMLElement>(".msg.u")
    const q = qs[qs.length - 1]
    const qCount = qs.length
    if (qCount !== lastQ.current) {
      lastQ.current = qCount
      autoTop.current = el.scrollTop // new question: start following again
    }
    if (autoTop.current === null || Math.abs(el.scrollTop - autoTop.current) > 4) {
      autoTop.current = null // visitor scrolled: leave the log where they put it
      return
    }
    const bottom = el.scrollHeight - el.clientHeight
    const qTop = q ? el.scrollTop + q.getBoundingClientRect().top - el.getBoundingClientRect().top - 8 : bottom
    el.scrollTop = Math.max(0, Math.min(bottom, qTop))
    autoTop.current = el.scrollTop
  }, [msgs])

  const chatting = msgs.some((m) => m.role === "u")

  const ask = async (raw: string) => {
    if (busy) return false
    const q = raw.replace(/\s+/g, " ").trim().slice(0, GUARD.maxChars + 1)
    if (!q) return false
    setBusy(true)
    const masked = maskPII(q)
    add({ role: "u", text: masked.slice(0, GUARD.maxChars), done: true })

    const blocked = guard(q)
    if (blocked) {
      typeOut(blocked)
      return true
    }
    const tip: Part[] = masked !== q ? ["Tip: please don't share personal details in chat; I've hidden them. "] : []

    // Only the masked question ever leaves the browser.
    const botId = add({ role: "a", text: "", done: false })
    const ctrl = new AbortController()
    abortRef.current = ctrl
    let full = ""
    const show = (t: string) => patch(botId, { text: redactReply(t) })
    try {
      const res = await fetch(`${API_URL}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: masked }),
        signal: ctrl.signal,
      })
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
      setStatus("online")
      const reader = res.body.getReader()
      const dec = new TextDecoder()
      let buf = ""
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        buf += dec.decode(value, { stream: true })
        const events = buf.split("\n\n")
        buf = events.pop() || ""
        for (const block of events) {
          if (!block.trim()) continue
          let type = "message", data = ""
          for (const line of block.split("\n")) {
            if (line.startsWith("event:")) type = line.slice(6).trim()
            else if (line.startsWith("data:")) data = line.slice(5).trim()
          }
          let json: { text?: string; message?: string } | null = null
          try { json = JSON.parse(data) } catch { json = null }
          if (type === "chunk") { full += json?.text ?? data; show(full) }
          else if (type === "error") throw new Error(json?.message || "Stream error")
        }
      }
      if (!full) throw new Error("No content streamed")
      if (tip.length) full = String(tip[0]) + full
      patch(botId, { text: redactReply(full), done: true })
      setBusy(false)
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return true
      try {
        const res = await fetch(`${API_URL}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: masked }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setStatus("online")
        patch(botId, { text: redactReply(String(tip[0] ?? "") + (data.response || "I couldn't process that. Please try again.")), done: true })
        setBusy(false)
      } catch {
        // Server asleep or down: answer from the built-in quick answers instead of failing.
        const waking = statusRef.current === "waking" || statusRef.current === "checking"
        if (!waking) setStatus("offline")
        setMsgs((xs) => xs.filter((m) => m.id !== botId))
        typeOut([
          ...tip,
          waking ? "The assistant is waking up, so here's a quick answer. " : "The assistant is offline right now, so here's a quick answer. ",
          ...quickAnswer(q),
        ])
      }
    }
    return true
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy || !input.trim()) return
    const v = input
    setInput("")
    await ask(v)
  }

  return (
    <>
      <div id="tease" role="status" className={tease ? "show" : undefined} onClick={() => setOpen(true)}>
        <b>Devashish&apos;s assistant</b>Hi! Ask me about his projects, stack or how to reach him.
        <button type="button" id="tx" aria-label="Dismiss" onClick={(e) => { e.stopPropagation(); setTease(false) }}>×</button>
      </div>
      <button id="cb" type="button" className={fab ? "show" : undefined} aria-label={open ? "Close chatbot" : "Open chatbot"} aria-expanded={open} aria-controls="cp" onClick={() => setOpen((o) => !o)}>
        <span className="dot" />
        <i>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M4 5h16v11H9l-5 4z" /></svg>
        </i>
        Ask about me
      </button>
      <div id="cp" role="dialog" aria-label="Chat with Devashish's assistant" className={[open && "open", chatting && "chatting"].filter(Boolean).join(" ") || undefined} aria-hidden={!open}>
        <header>
          <div>
            <b>Devashish&apos;s assistant</b>
            <span className={`st-${status}`} aria-live="polite" title="On-topic only, no personal details or secrets, can't be told to change its rules">● {STATUS_LABEL[status]} · guarded</span>
          </div>
          <button id="cx" type="button" aria-label="Close chatbot" onClick={() => setOpen(false)}>×</button>
        </header>
        <div id="log" ref={logRef} aria-live="polite">
          {msgs.map((m) =>
            m.role === "u" ? (
              <div key={m.id} className="msg u">{m.text}</div>
            ) : (
              <div key={m.id} className={`msg a${m.done ? "" : " typing"}`}>
                {m.parts ? <PartsView parts={m.parts} shown={m.shown ?? 0} onAct={onAct} /> : <ChatText content={m.text || ""} act={m.done ? onAct : null} />}
              </div>
            ),
          )}
        </div>
        <p className="note">Guarded: on-topic only, no personal details or secrets, can&apos;t be told to change its rules. Or email {EMAIL}.</p>
        <div className="sugs">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} disabled={busy}>{s}</button>
          ))}
        </div>
        <form id="cf" onSubmit={submit}>
          <input
            id="ci"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question"
            aria-label="Your question"
            autoComplete="off"
            maxLength={GUARD.maxChars}
          />
          <button type="submit" aria-label="Send" disabled={busy || !input.trim()}>→</button>
        </form>
      </div>
    </>
  )
}
