import Link from "next/link"
import { EMAIL } from "@/lib/site-data"

export const metadata = { title: "Page not found · Devashish Bose" }

export default function NotFound() {
  return (
    <main id="top" className="nf">
      <Link href="/" className="logo">
        <i>DB</i>Devashish Bose
      </Link>
      <p className="nf-code" aria-hidden="true">404</p>
      <h1>This page doesn&apos;t exist.</h1>
      <p className="nf-copy">The link may be old or mistyped. Everything lives on the home page: projects, skills, experience and contact.</p>
      <div className="nf-cta">
        <Link href="/" className="btn pri">Back to the portfolio →</Link>
        <a href={`mailto:${EMAIL}`} className="btn">Email me</a>
      </div>
    </main>
  )
}
