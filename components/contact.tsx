"use client"

import type React from "react"
import { useRef } from "react"
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Github,
} from "lucide-react"
import { useState } from "react"
import emailjs from "@emailjs/browser"
import { motion, useInView } from "framer-motion"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface ValidationErrors {
  [key: string]: string
}

const EMAILJS = {
  serviceId: "service_sv4zwbl",
  templateId: "template_ijeplqd",
  autoReplyId: "template_ltaz7fe",
  publicKey: "UnROHaX9XQSSOqfpP",
}

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const alertRef = useRef<HTMLDivElement | null>(null)

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [statusMessage, setStatusMessage] = useState("")

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {}
    if (!formData.name.trim()) newErrors.name = "Name is required"
    else if (formData.name.trim().length < 2) newErrors.name = "Name must be at least 2 characters"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email"
    if (!formData.subject.trim()) newErrors.subject = "Subject is required"
    else if (formData.subject.trim().length < 5) newErrors.subject = "Subject must be at least 5 characters"
    if (!formData.message.trim()) newErrors.message = "Message is required"
    else if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }))
    if (submitStatus !== "idle") {
      setSubmitStatus("idle")
      setStatusMessage("")
    }
  }

  const sendWithEmailJS = async () => {
    const params = {
      to_name: "Devashish Bose",
      to_email: "bosedevashish7@gmail.com",
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      reply_to: formData.email,
    }
    await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, { publicKey: EMAILJS.publicKey })
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.autoReplyId,
        { from_name: formData.name, from_email: formData.email, subject: formData.subject, message: formData.message },
        { publicKey: EMAILJS.publicKey }
      )
    } catch {
      // Ignore auto-reply errors
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setStatusMessage("")
    try {
      await sendWithEmailJS()
      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
      setErrors({})
      setTimeout(() => alertRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50)
    } catch (error) {
      console.error("EmailJS send error:", error)
      setSubmitStatus("error")
      setStatusMessage("Failed to send message. Please try again or contact me directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClasses = (fieldName: string) =>
    `w-full px-4 py-3 bg-muted/10 border rounded-xl text-foreground font-inter focus:outline-none transition-all duration-300 text-sm ${
      errors[fieldName]
        ? "border-red-500/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
        : "border-border/30 focus:border-aura-indigo/50 focus:ring-2 focus:ring-aura-indigo/10"
    }`

  return (
    <section id="contact" className="py-24 px-6" aria-labelledby="contact-heading">
      <div className="max-w-6xl mx-auto" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-number block mb-4">06 / Connect</span>
          <h2
            id="contact-heading"
            className="text-4xl md:text-6xl lg:text-7xl font-black font-outfit gradient-text-primary mb-6 tracking-tight"
          >
            {"Let's Build Something"}
            <br />
            Extraordinary
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re looking for an AI/LLM engineer, a Python backend developer,
            or just want to discuss technology — I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            <h3 className="text-lg font-bold font-outfit text-foreground mb-6">
              Quick Connect
            </h3>

            {[
              { icon: Mail, label: "Email", value: "bosedevashish7@gmail.com", href: "mailto:bosedevashish7@gmail.com", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-200 dark:border-blue-500/20" },
              { icon: Phone, label: "Phone", value: "+91 91092 64397", href: "tel:+919109264397", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10", border: "border-emerald-200 dark:border-emerald-500/20" },
              { icon: Linkedin, label: "LinkedIn", value: "Devashish Bose", href: "https://linkedin.com/in/devashish-bose-bb044223a", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10", border: "border-violet-200 dark:border-violet-500/20" },
              { icon: Github, label: "GitHub", value: "devashish588", href: "https://github.com/devashish588", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10", border: "border-amber-200 dark:border-amber-500/20" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "LinkedIn" || item.label === "GitHub" ? "_blank" : undefined}
                rel={item.label === "LinkedIn" || item.label === "GitHub" ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 p-4 rounded-xl bg-card/30 border border-border/20 hover:border-aura-indigo/20 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-lg ${item.bg} border ${item.border} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground font-outfit block">{item.label}</span>
                  <span className="text-sm font-outfit font-medium text-foreground">{item.value}</span>
                </div>
              </a>
            ))}

            <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
              <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <span className="text-xs text-muted-foreground font-outfit block">Location</span>
                <span className="text-sm font-outfit font-medium text-foreground">India (Remote)</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-3 p-6 md:p-8 rounded-2xl bg-card/20 border border-border/20"
          >
            <h3 className="text-lg font-bold font-outfit text-foreground mb-6">
              Send a Message
            </h3>

            {submitStatus === "success" && (
              <div ref={alertRef} className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl mb-6" role="alert">
                <CheckCircle className="text-emerald-400 flex-shrink-0" size={18} />
                <span className="text-emerald-400 font-outfit font-medium text-sm">
                  Message sent successfully! I&apos;ll get back to you soon.
                </span>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl mb-6" role="alert">
                <AlertCircle className="text-red-400 flex-shrink-0" size={18} />
                <span className="text-red-400 font-outfit font-medium text-sm">
                  {statusMessage || "Failed to send. Please try again."}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-outfit font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className={inputClasses("name")} placeholder="Your name" />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-outfit font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className={inputClasses("email")} placeholder="you@email.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-outfit font-medium text-foreground mb-2">
                  Subject *
                </label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className={inputClasses("subject")} placeholder="What's this about?" />
                {errors.subject && <p className="mt-1 text-xs text-red-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-outfit font-medium text-foreground mb-2">
                  Message *
                </label>
                <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} className={`${inputClasses("message")} resize-none`} placeholder="Tell me about your project..." />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-outfit font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-200 dark:hover:shadow-indigo-900/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
