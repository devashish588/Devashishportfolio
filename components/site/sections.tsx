import { Fragment } from "react"
import type React from "react"
import {
  BINS, CAT, CODE, DETAIL, EMAIL, GITHUB, JOBS, LINKEDIN, PROJECTS, RESUME, ROLES, SHIP, STEPS, TECH, TESTS, shortTitle, usedBy,
} from "@/lib/site-data"
import { DIAGRAM_SVG, ISO_SVG, PICS } from "@/lib/site-svg"
import ContactForm from "./contact-form"

type Vars = React.CSSProperties & Record<`--${string}`, string | number>
const v = (o: Record<string, string | number>) => o as Vars

const ext = { target: "_blank", rel: "noopener" } as const

export function CopyIcons() {
  return (
    <>
      <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" />
        <path d="M16 8V4H4v12h4" />
      </svg>
      <svg className="ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" aria-hidden="true">
        <path d="m5 12 5 5 9-10" />
      </svg>
    </>
  )
}

const NAV: [string, string][] = [
  ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["how", "How I work"], ["exp", "Experience"], ["contact", "Contact"],
]

export function Header() {
  return (
    <>
      <div id="bar" />
      <div id="strip">
        <span>Open to AI/LLM engineer and Python backend roles.</span>
        <a href={RESUME} {...ext}>Download résumé →</a>
      </div>
      <nav id="nav" aria-label="Main">
        <div className="wrap">
          <a className="logo" href="#top"><i>DB</i>Devashish Bose</a>
          <div className="links" id="links">
            <i id="ind" aria-hidden="true" />
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </div>
          <a className="btn pri" href="#contact">Get in touch</a>
          <button id="mbtn" type="button" aria-expanded="false" aria-controls="mnav"><i><b /><b /><b /></i>Menu</button>
          <button id="theme" type="button" aria-label="Switch theme">
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
          </button>
        </div>
        <div id="mnav" aria-label="Site menu">
          {NAV.slice(0, 5).map(([id, label], i) => <a key={id} href={`#${id}`} style={v({ "--i": i })}>{label} <span>→</span></a>)}
          <a className="pri" href="#contact" style={v({ "--i": 5 })}>Get in touch <span>→</span></a>
          <a className="res" href={RESUME} {...ext} style={v({ "--i": 6 })}>Download résumé <span>↓</span></a>
          <button type="button" className="res mcopy" data-copy style={v({ "--i": 7 })}>Copy email <span>⧉</span></button>
        </div>
      </nav>
    </>
  )
}

export function Hero() {
  let ci = 0
  const line = (t: string) => (
    <span className="ln">
      {[...t].map((ch) => <span key={ci} className="ch" style={v({ "--i": ci++ })}>{ch}</span>)}
    </span>
  )
  return (
    <section className="hero">
      <div className="wrap">
        <div id="hcopy">
          <div className="badge fade" style={v({ "--dl": ".05s" })}><b />Interning at MedaVida and Praroh Foundation</div>
          <h1 id="name" aria-label="Devashish Bose">{line("Devashish")}{line("Bose")}</h1>
          <div className="role fade" style={v({ "--dl": ".8s" })}>
            <span>I work on</span>
            <span className="roll" id="roll">
              {ROLES.map((r, i) => <span key={r} className={i === 0 ? "on first" : undefined}>{r}</span>)}
            </span>
          </div>
          <p className="lede fade" style={v({ "--dl": ".95s" })}>
            I build Python backends for LLM apps: <b>RAG search, LangGraph agents, OCR pipelines</b> and <b>RLHF/SFT evaluation</b>. I design them, test them and ship them end to end.
          </p>
          <div className="ctas fade" style={v({ "--dl": "1.1s" })}>
            <a className="btn pri" href={RESUME} {...ext}>
              Download résumé
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square"><path d="M12 4v12m0 0 5-5m-5 5-5-5M5 20h14" /></svg>
            </a>
            <button className="btn out" id="askbtn" type="button">Ask the chatbot</button>
          </div>
          <div className="hmail fade" style={v({ "--dl": "1.2s" })}>
            <span>{EMAIL}</span>
            <button type="button" className="copy" data-copy aria-label="Copy email address"><CopyIcons /><b>Copy</b></button>
          </div>
        </div>
        <div className="art">
          <svg
            id="iso"
            viewBox="0 0 600 600"
            role="img"
            aria-label="Isometric stack: LLM apps (Applyr, RAG, OCR, chatbot) on Python backends (FastAPI, Django, Flask, Node.js) on data and evaluation (PostgreSQL, ChromaDB, RLHF, SFT)"
            dangerouslySetInnerHTML={{ __html: ISO_SVG }}
          />
          <div className="term" aria-label="Terminal"><div className="tt"><i /><i /><i /><span>terminal</span></div><pre id="tt" /></div>
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const row = TECH.map(([t, c], i) => <span key={i} style={v({ "--c": c })}>{t}</span>)
  return (
    <div className="mq" aria-hidden="true">
      <div className="row" id="r1">{row}{row}{row}</div>
    </div>
  )
}

const icon = (d: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">{d}</svg>
)

export function About() {
  const path: [string, string][] = [["IoT", "#ffcbc8"], ["Data", "#ffde00"], ["Full stack", "#ffdcbd"], ["LLM evals", "#97d4ff"], ["AI engineering", "#b0fff4"]]
  return (
    <section className="blk" id="about">
      <div className="wrap ab">
        <div className="story">
          <span className="kick rv">About</span>
          <h2 className="scr rv">From IoT hardware to AI systems</h2>
          <p className="rv">I started in a <b>B.Tech in Internet of Things</b>, wiring sensors to microcontrollers. Along the way I moved up the stack: data analysis, then full-stack apps, then evaluating LLMs for RLHF and SFT. Now I build the <b>Python backends behind LLM apps</b>.</p>
          <p className="rv">I&apos;m an AI SDE intern at MedaVida and an AI research intern at Praroh Foundation. Outside code, I was Social Media Head of the Science Club at MITS and I play competitive football.</p>
          <ol className="path" id="path" aria-label="My path so far">
            {path.map(([t, c], i) => <li key={t} style={v({ "--i": i, "--c": c })}><span>{t}</span></li>)}
          </ol>
        </div>
        <div className="facts">
          <div className="fact rv" style={v({ "--c": "#97d4ff", "--i": 0 })}>
            <div className="hd">{icon(<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></>)}Education</div>
            <div className="bd"><h3>B.Tech, Internet of Things</h3><p>MITS Gwalior (RGPV), class of 2026</p><p>CGPA 7.44 · recent semester 8.4</p></div>
          </div>
          <div className="fact rv" style={v({ "--c": "#b0fff4", "--i": 1 })}>
            <div className="hd">{icon(<><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></>)}Location</div>
            <div className="bd"><h3>Gwalior, India</h3><p>Open to remote roles across India</p><p>Looking for AI/LLM engineer and Python backend roles</p></div>
          </div>
          <div className="fact rv wide" style={v({ "--c": "#ffde00", "--i": 2 })}>
            <div className="hd">{icon(<><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 22l5-3 5 3-1.5-8" /></>)}Certifications</div>
            <div className="bd"><ul><li>Oracle Agentic AI Foundations Associate<small>Oracle University · Jun 2026</small></li><li>GitHub Foundations<small>GitHub Education · Jun 2026</small></li></ul></div>
          </div>
          <div className="fact rv wide" style={v({ "--c": "#ffdcbd", "--i": 3 })}>
            <div className="hd">{icon(<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />)}Recognition</div>
            <div className="bd"><ul><li>Best Performer of the internship cohort<small>Elevate Labs · 2025</small></li><li>Built SlotZero at the MedaVida hackathon<small>MedaVida · 2026</small></li></ul></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="blk" id="skills" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <div><span className="kick rv">Stack</span><h2 className="scr rv">What I build with</h2></div>
          <p className="rv">Grouped the way I use them.</p>
        </div>
        <p className="skhint rv">Tap a skill to see the projects that use it. The number is how many projects.</p>
        <div className="bins" id="bins">
          {BINS.map(([h, c, skills]) => (
            <div key={h} className="bin" style={v({ "--c": c })}>
              <h3>{h}</h3>
              <div>
                {skills.map((s, i) => {
                  const u = usedBy(s)
                  return u.length ? (
                    <button key={s} type="button" className="sk" data-sk={s} aria-pressed="false" data-tip={"Used in: " + u.map((j) => shortTitle(PROJECTS[j].title)).join(", ")} style={v({ "--i": i })}>
                      {s}<b>{u.length}</b>
                    </button>
                  ) : (
                    <span key={s} style={v({ "--i": i })}>{s}</span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  const filters: [string, string, number][] = [
    ["all", "All", PROJECTS.length],
    ...(Object.entries(CAT) as [string, [string, string]][]).map(([k, [n]]) => [k, n, PROJECTS.filter((p) => p.cat === k).length] as [string, string, number]),
  ]
  return (
    <section className="blk" id="projects">
      <div className="wrap">
        <div className="head">
          <div><span className="kick rv">{PROJECTS.length} projects</span><h2 className="scr rv">Things I&apos;ve built</h2></div>
          <p className="rv">Filter by area. Every card has a short overview, the stack and a link.</p>
        </div>
        <div className="filters" id="filters" role="group" aria-label="Filter projects">
          {filters.map(([k, n, c], i) => <button key={k} type="button" data-f={k} aria-pressed={i === 0}>{n}<span>{c}</span></button>)}
        </div>
        <div id="skillbar" role="status" />
        <div className="grid" id="grid">
          {PROJECTS.map((p, k) => {
            const [catName, col] = CAT[p.cat]
            return (
              <article key={p.title} className={`pc${DETAIL[k] ? " feat" : ""}`} data-c={p.cat} data-k={k} style={v({ "--c": col })}>
                <div className="hd"><span>{catName}</span>{p.featured && <em>Featured</em>}</div>
                <div className="shot" dangerouslySetInnerHTML={{ __html: PICS[k](col) }} />
                <div className="bd">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul className="tg">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="lk">
                    {p.github ? <a href={p.github} {...ext}>Code ↗</a> : <span>Code on request</span>}
                    {p.live && <a href={p.live} {...ext}>Live ↗</a>}
                    {DETAIL[k] && <button type="button" className="more" data-k={k} aria-haspopup="dialog">Read more →</button>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function HowIWork() {
  return (
    <section className="pin" id="how">
      <div className="stick">
        <div className="wrap hw">
          <div>
            <span className="kick">How I work</span>
            <div className="steps" id="steps">
              {STEPS.map(([n, h, p]) => <div key={n} className="st"><h3><b>{n}</b>{h}</h3><p>{p}</p></div>)}
            </div>
            <div className="ticks" id="ticks">{STEPS.map(([n, h]) => <i key={n}>{h}</i>)}</div>
          </div>
          <div className="win">
            <div className="tb"><i /><i /><i /><span id="wt">{STEPS[0][3]}</span></div>
            <div className="pane">
              <div className="pv" id="pv0"><svg className="dg" id="dg" viewBox="0 0 520 380" dangerouslySetInnerHTML={{ __html: DIAGRAM_SVG }} /></div>
              <div className="pv" id="pv1"><div className="code" id="code" data-lines={CODE.length} /></div>
              <div className="pv" id="pv2"><ul className="tests" id="tests">{TESTS.map((t) => <li key={t}><span>{t}</span><b>…</b></li>)}</ul></div>
              <div className="pv" id="pv3"><div className="ship" id="ship">{SHIP.map(([t, c]) => <div key={t} className={c || undefined}><i />{t}</div>)}</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const pad = (n: number) => String(n).padStart(2, "0")
  return (
    <section className="blk" id="exp">
      <div className="wrap">
        <div className="head">
          <div><span className="kick rv">{JOBS.length} internships</span><h2 className="scr rv">Where I&apos;ve worked</h2></div>
          <p className="rv">Newest first. Each card stacks on the last as you scroll.</p>
        </div>
        <div className="tl" id="tl">
          {JOBS.map((j, i) => (
            <article key={j.company} className="job" style={v({ "--c": j.color, "--i": i })}>
              <div className="jin">
                <div className="hd">
                  <span><b>{j.company}</b>{j.now && <span className="now">Now</span>}</span>
                  <span>{pad(i + 1)} / {pad(JOBS.length)}</span>
                </div>
                <div className="bd">
                  <div><h3>{j.role}</h3><div className="r">{j.when}</div></div>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <h2 className="big" id="big"><span>Let&apos;s build</span><span>something real</span></h2>
        <div className="cg">
          <div>
            <p>Open to AI/LLM engineer and Python backend roles. The fastest way to reach me is email.</p>
            <div className="mrow">
              <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" className="copy big" data-copy aria-label="Copy email address"><CopyIcons /><b>Copy email</b></button>
            </div>
            <div className="soc">
              <a className="btn" href={GITHUB} {...ext}>GitHub</a>
              <a className="btn" href={LINKEDIN} {...ext}>LinkedIn</a>
              <a className="btn" href={RESUME} {...ext}>Résumé</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="foot">
      <div className="fbig" aria-hidden="true">
        <div className="frow" id="frow">
          {[0, 1, 2, 3].map((i) => <Fragment key={i}><span>Devashish Bose</span><i>/</i></Fragment>)}
        </div>
      </div>
      <div className="wrap fgrid">
        <div><p className="fk">Thanks for scrolling this far.</p><p className="fs2">AI/LLM engineer and Python backend developer, based in Gwalior, India.</p></div>
        <div className="flinks">
          <a className="btn out" href={GITHUB} {...ext}>GitHub</a>
          <a className="btn out" href={LINKEDIN} {...ext}>LinkedIn</a>
          <button type="button" className="btn out" data-copy aria-label="Copy email address"><CopyIcons /><b>Copy email</b></button>
        </div>
        <a className="btn pri" id="totop" href="#top">
          Back to top
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square"><path d="M12 20V5m0 0-6 6m6-6 6 6" /></svg>
        </a>
      </div>
      <div className="wrap fbar"><span>© {new Date().getFullYear()} Devashish Bose</span><span>Built with Next.js</span></div>
    </footer>
  )
}
