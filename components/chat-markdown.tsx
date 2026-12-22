import type React from "react"

// Minimal, dependency-free markdown for chatbot replies.
// Supports: paragraphs, "-"/"*" bullet lists, "1." numbered lists,
// **bold**, `inline code` and [links](https://...). Everything else is plain text
// (React escapes it, so model output can't inject HTML).

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const key = `${keyPrefix}-${i}`
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={key} className="px-1 py-0.5 rounded bg-muted text-[0.85em] font-jetbrains-mono break-all">
          {part.slice(1, -1)}
        </code>
      )
    }
    const link =
      part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/) ??
      (/^https?:\/\/\S+$/.test(part) ? [part, part.replace(/^https?:\/\//, ""), part] : null)
    if (link) {
      return (
        <a
          key={key}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-aura-indigo underline underline-offset-2 break-all"
        >
          {link[1]}
        </a>
      )
    }
    return part
  })
}

type Block =
  | { type: "p"; lines: string[] }
  | { type: "ul" | "ol"; items: string[] }

const BULLET = /^\s*[-*•]\s+(.*)$/
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/

function toBlocks(content: string): Block[] {
  const blocks: Block[] = []
  for (const raw of content.split("\n")) {
    const line = raw.trimEnd()
    const last = blocks[blocks.length - 1]
    const bullet = line.match(BULLET)
    const listMatch = bullet ?? line.match(NUMBERED)

    if (listMatch) {
      const type = bullet ? "ul" : "ol"
      const text = listMatch[1]
      if (last && last.type === type) last.items.push(text)
      else blocks.push({ type, items: [text] })
    } else if (!line.trim()) {
      blocks.push({ type: "p", lines: [] }) // blank line ends the current block
    } else if (last && last.type === "p") {
      last.lines.push(line)
    } else {
      blocks.push({ type: "p", lines: [line] })
    }
  }
  return blocks.filter((b) => (b.type === "p" ? b.lines.length > 0 : b.items.length > 0))
}

export default function ChatMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-2">
      {toBlocks(content).map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="whitespace-pre-wrap">
              {renderInline(block.lines.join("\n"), `p${i}`)}
            </p>
          )
        }
        const List = block.type
        return (
          <List
            key={i}
            className={`pl-5 space-y-1 ${block.type === "ul" ? "list-disc" : "list-decimal"} marker:text-muted-foreground`}
          >
            {block.items.map((item, j) => (
              <li key={j}>{renderInline(item, `l${i}-${j}`)}</li>
            ))}
          </List>
        )
      })}
    </div>
  )
}
