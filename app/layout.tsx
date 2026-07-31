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
  title: "Devashish Bose — AI Engineer & Full Stack Developer",
  description:
    "AI Engineer and Full Stack Developer building production-ready GenAI systems, RAG pipelines, scalable backends, and modern web applications. Experienced in RLHF, SFT, LangChain, React, Next.js, FastAPI, and PostgreSQL.",
  keywords: "AI Engineer, Full Stack Developer, GenAI, RAG, LLM, RLHF, React, Next.js, FastAPI, LangChain, Python, Devashish Bose",
  authors: [{ name: "Devashish Bose" }],
  openGraph: {
    title: "Devashish Bose — AI Engineer & Full Stack Developer",
    description:
      "Building production-ready GenAI systems, RAG pipelines, scalable backends, and modern web applications.",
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
