"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/devashish588",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/devashish-bose-bb044223a",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:bosedevashish7@gmail.com",
    label: "Email",
  },
]

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export default function Footer() {
  return (
    <footer className="border-t border-border/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-start mb-10">
          {/* Brand */}
          <div>
            <span className="text-xl font-black font-outfit gradient-text-primary">
              DB
            </span>
            <p className="text-sm text-muted-foreground font-inter mt-2 max-w-xs leading-relaxed">
              AI/LLM Engineer & Python Backend Developer building production-grade
              systems.
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap gap-4" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground font-outfit hover:text-aura-indigo transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex gap-3 md:justify-end">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="p-2.5 rounded-lg border border-border/20 hover:border-aura-indigo/30 hover:bg-aura-indigo/5 transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon size={16} className="text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60 font-inter flex items-center gap-1">
            © {new Date().getFullYear()} Devashish Bose. Built with{" "}
            <Heart size={12} className="text-red-400/60 inline" /> using
            Next.js & Tailwind CSS.
          </p>
          <p className="text-xs text-muted-foreground/40 font-jetbrains-mono">
            v2.0
          </p>
        </div>
      </div>
    </footer>
  )
}
