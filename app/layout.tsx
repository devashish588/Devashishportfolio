import type React from "react"
import type { Metadata, Viewport } from "next"
import { Martian_Mono, Onest } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/site-data"

const martian = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
  axes: ["wdth"],
})

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://devashishportfolio-steel.vercel.app"),
  alternates: { canonical: "/" },
  title: "Devashish Bose — AI/LLM Engineer & Python Backend Developer",
  description:
    "AI/LLM Engineer building Python backends for LLM apps: hybrid RAG, LangGraph agents, OCR pipelines, concurrency-safe APIs, and RLHF/SFT evaluation. FastAPI, LangChain, PostgreSQL, React.",
  keywords:
    "AI Engineer, LLM Engineer, Python Backend, RAG, Hybrid Retrieval, LLM Agents, LangGraph, LLM Evaluation, RLHF, FastAPI, LangChain, Devashish Bose",
  authors: [{ name: "Devashish Bose" }],
  openGraph: {
    title: "Devashish Bose — AI/LLM Engineer & Python Backend Developer",
    description: "Python backends for LLM apps: hybrid RAG, LangGraph agents, OCR pipelines, and LLM evaluation.",
    url: "/",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devashish Bose — AI/LLM Engineer & Python Backend Developer",
    description: "Python backends for LLM apps: hybrid RAG, LangGraph agents, OCR pipelines, and LLM evaluation.",
  },
  robots: { index: true, follow: true },
}

// Tells search engines who the site is about (name, role, profiles)
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Devashish Bose",
  url: "https://devashishportfolio-steel.vercel.app",
  jobTitle: "AI/LLM Engineer",
  email: `mailto:${EMAIL}`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Madhav Institute of Technology and Science, Gwalior" },
  knowsAbout: ["Large language models", "Retrieval-augmented generation", "LangGraph", "FastAPI", "Python", "LLM evaluation"],
  sameAs: [GITHUB, LINKEDIN],
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efea" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1b19" },
  ],
}

// Runs before first paint: restores the saved theme (no flash) and the
// "play motion anyway" choice for visitors whose device asks for reduced motion.
const BOOT = `try{var d=document.documentElement;if(location.hash==="#motion"||sessionStorage.getItem("fm"))d.classList.add("fm");var t=localStorage.getItem("theme");if(t==="dark"||t==="light")d.dataset.theme=t}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${martian.variable} ${onest.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#top">
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
