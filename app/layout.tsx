import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Open_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import SkipLink from "@/components/accessibility/skip-link"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
})

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://devashishportfolio-steel.vercel.app"),
  alternates: { canonical: "/" },
  title: "Devashish Bose — AI/LLM Engineer & Python Backend Developer",
  description:
    "AI/LLM Engineer building Python backends for LLM apps: hybrid RAG, LangGraph agents, OCR pipelines, concurrency-safe APIs, and RLHF/SFT evaluation. FastAPI, LangChain, PostgreSQL, React.",
  keywords: "AI Engineer, LLM Engineer, Python Backend, RAG, Hybrid Retrieval, LLM Agents, LangGraph, LLM Evaluation, RLHF, FastAPI, LangChain, Devashish Bose",
  authors: [{ name: "Devashish Bose" }],
  openGraph: {
    title: "Devashish Bose — AI/LLM Engineer & Python Backend Developer",
    description:
      "Python backends for LLM apps: hybrid RAG, LangGraph agents, OCR pipelines, and LLM evaluation.",
    url: "/",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${openSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        <SkipLink />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
