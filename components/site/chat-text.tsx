import type React from "react"
import { LINKS } from "@/lib/chat-guard"

// Minimal markdown for chatbot replies: paragraphs, "-"/"1." lists, **bold**,
// `code` and [links](https://...). React escapes everything else, so model
// output can't inject HTML. Names of projects and sections become page links.

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g
const LINK_RX = new RegExp(LINKS.map(([p]) => `(${p})`).join("|"), "gi")

type Act = (target: string) => void

function linkify(text: string, key: string, used: Set<string>, act: Act | null): React.ReactNode[] {
  if (!act) return [text]
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK_RX)) {
    const gi = m.slice(1).findIndex((g) => g !== undefined)
    const target = LINKS[gi][1]
    if (used.has(target)) continue
    used.add(target)
    out.push(text.slice(last, m.index))
    out.push(
      <button key={`${key}-${m.index}`} type="button" className="clink" onClick={() => act(target)}>
        {m[0]}
      </button>,
    )
    last = m.index! + m[0].length
  }
  out.push(text.slice(last))
  return out
}

function inline(text: string, key: string, used: Set<string>, act: Act | null): React.ReactNode[] {
  return text.split(INLINE).flatMap((part, i): React.ReactNode[] => {
    const k = `${key}-${i}`
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return [<strong key={k}>{linkify(part.slice(2, -2), k, used, act)}</strong>]
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return [<code key={k}>{part.slice(1, -1)}</code>]
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/) ?? (/^https?:\/\/\S+$/.test(part) ? [part, part.replace(/^https?:\/\//, ""), part] : null)
    if (link)
      return [
        <a key={k} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>,
      ]
    return linkify(part, k, used, act)
  })
}

type Block = { type: "p"; lines: string[] } | { type: "ul" | "ol"; items: string[] }
const BULLET = /^\s*[-*•]\s+(.*)$/
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/

function toBlocks(content: string): Block[] {
  const blocks: Block[] = []
  for (const raw of content.split("\n")) {
    const line = raw.trimEnd()
    const last = blocks[blocks.length - 1]
    const bullet = line.match(BULLET)
    const m = bullet ?? line.match(NUMBERED)
    if (m) {
      const type = bullet ? "ul" : "ol"
      if (last && last.type === type) last.items.push(m[1])
      else blocks.push({ type, items: [m[1]] })
    } else if (!line.trim()) blocks.push({ type: "p", lines: [] })
    else if (last && last.type === "p") last.lines.push(line)
    else blocks.push({ type: "p", lines: [line] })
  }
  return blocks.filter((b) => (b.type === "p" ? b.lines.length > 0 : b.items.length > 0))
}

/** Renders a model reply. Page links are added only once the reply is complete. */
export default function ChatText({ content, act }: { content: string; act: Act | null }) {
  const used = new Set<string>()
  return (
    <>
      {toBlocks(content).map((b, i) => {
        if (b.type === "p") return <p key={i}>{inline(b.lines.join("\n"), `p${i}`, used, act)}</p>
        const List = b.type
        return (
          <List key={i}>
            {b.items.map((item, j) => (
              <li key={j}>{inline(item, `l${i}-${j}`, used, act)}</li>
            ))}
          </List>
        )
      })}
    </>
  )
}
