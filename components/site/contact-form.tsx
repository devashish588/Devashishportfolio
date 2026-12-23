"use client"

import { useRef, useState } from "react"
import type React from "react"
import emailjs from "@emailjs/browser"
import { EMAIL } from "@/lib/site-data"

const EMAILJS = {
  serviceId: "service_sv4zwbl",
  templateId: "template_ijeplqd",
  autoReplyId: "template_ltaz7fe",
  publicKey: "UnROHaX9XQSSOqfpP",
}

type Field = "name" | "email" | "message"
type Errors = Partial<Record<Field, string>>

const validate = (d: Record<Field, string>): Errors => {
  const e: Errors = {}
  if (d.name.trim().length < 2) e.name = "Please enter your name"
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Please enter a valid email"
  if (d.message.trim().length < 10) e.message = "Please write at least 10 characters"
  return e
}

export default function ContactForm() {
  const [data, setData] = useState<Record<Field, string>>({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle")
  const trap = useRef<HTMLInputElement>(null)
  const lastSent = useRef(0)

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
    if (state === "ok" || state === "err") setState("idle")
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Bots fill every field, people never see this one.
    if (trap.current?.value) {
      setState("ok")
      return
    }
    const errs = validate(data)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (Date.now() - lastSent.current < 30_000) {
      setState("err")
      return
    }
    setState("sending")
    const subject = `Portfolio message from ${data.name.trim()}`
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          to_name: "Devashish Bose",
          to_email: EMAIL,
          from_name: data.name.trim(),
          from_email: data.email.trim(),
          subject,
          message: data.message.trim(),
          reply_to: data.email.trim(),
        },
        { publicKey: EMAILJS.publicKey },
      )
      emailjs
        .send(
          EMAILJS.serviceId,
          EMAILJS.autoReplyId,
          { from_name: data.name.trim(), from_email: data.email.trim(), subject, message: data.message.trim() },
          { publicKey: EMAILJS.publicKey },
        )
        .catch(() => {})
      lastSent.current = Date.now()
      setData({ name: "", email: "", message: "" })
      setState("ok")
    } catch (err) {
      console.error("EmailJS send error:", err)
      setState("err")
    }
  }

  const status =
    state === "ok"
      ? "Thanks! Your message is on its way. I'll reply by email."
      : state === "err"
        ? Date.now() - lastSent.current < 30_000
          ? "You just sent a message. Please wait a moment before sending another."
          : `Something went wrong. Please try again, or email ${EMAIL}.`
        : ""

  return (
    <form id="form" onSubmit={submit} noValidate>
      <label>
        Your name {errors.name && <small>{errors.name}</small>}
        <input id="fn" name="name" autoComplete="name" value={data.name} onChange={set("name")} aria-invalid={!!errors.name} maxLength={80} />
      </label>
      <label>
        Email {errors.email && <small>{errors.email}</small>}
        <input id="fe" name="email" type="email" autoComplete="email" value={data.email} onChange={set("email")} aria-invalid={!!errors.email} maxLength={120} />
      </label>
      <label>
        Message {errors.message && <small>{errors.message}</small>}
        <textarea id="fm" name="message" value={data.message} onChange={set("message")} aria-invalid={!!errors.message} maxLength={3000} />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input ref={trap} name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn pri" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message →"}
      </button>
      <div id="fs" role="status" className={state === "ok" ? "ok" : state === "err" ? "err" : undefined}>
        {status}
      </div>
    </form>
  )
}
