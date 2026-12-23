"use client"
/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect } from "react"
import { CAT, CODE, DE, DETAIL, EMAIL, FEATURED, PROJECTS, SECTION_NAMES, STEPS, TERM, TESTS, SHIP, shortTitle, usedBy } from "@/lib/site-data"
import { PICS } from "@/lib/site-svg"
import { site } from "@/lib/site-bridge"

/**
 * All the page motion and interaction, ported from the motion preview:
 * theme switch, hero name and role roll, terminal, scroll-driven stack, marquee,
 * project filters, skill links, project drawer, stacking job cards, pinned
 * "How I work" scene, animated section hops, custom cursor, copy email, phone menu.
 * Renders only the floating overlays; the page markup comes from the sections.
 */
export default function SiteEngine() {
  useEffect(() => {
    const $ = (s: string) => document.querySelector(s) as any
    const $$ = (s: string) => [...document.querySelectorAll(s)] as any[]
    const root = document.documentElement
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches && !root.classList.contains("fm")
    const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
    const esc = (s: unknown) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

    // --- lifetime bookkeeping, so React strict mode / unmount leaves nothing behind
    let alive = true
    const offs: (() => void)[] = []
    const on = (t: any, ev: string, fn: any, opt?: any) => {
      t.addEventListener(ev, fn, opt)
      offs.push(() => t.removeEventListener(ev, fn, opt))
    }
    const timers = new Set<any>()
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        timers.delete(id)
        if (alive) fn()
      }, ms)
      timers.add(id)
      return id
    }
    const every = (fn: () => void, ms: number) => {
      const id = setInterval(fn, ms)
      offs.push(() => clearInterval(id))
    }
    site.reducedMotion = () => RM

    /* theme */
    const themeBtn = $("#theme")
    const curTheme = () => root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    const syncTheme = () => {
      const t = curTheme()
      themeBtn.dataset.mode = t
      themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme")
    }
    syncTheme()
    on(matchMedia("(prefers-color-scheme: dark)"), "change", syncTheme)
    on(themeBtn, "click", () => {
      const next = curTheme() === "dark" ? "light" : "dark"
      const apply = () => {
        root.dataset.theme = next
        try { localStorage.setItem("theme", next) } catch {}
        syncTheme()
      }
      const d = document as any
      if (d.startViewTransition && !RM) {
        const r = themeBtn.getBoundingClientRect()
        root.style.setProperty("--vx", r.left + r.width / 2 + "px")
        root.style.setProperty("--vy", r.top + r.height / 2 + "px")
        d.startViewTransition(apply)
      } else apply()
    })
    on($("#fmb"), "click", () => {
      try { sessionStorage.setItem("fm", "1") } catch {}
      location.hash = "motion"
      location.reload()
    })

    /* hero name + role roll */
    const name = $("#name")
    const fitName = () => {
      const l = name.querySelector(".ln")
      name.style.fontSize = ""
      name.style.fontStretch = "112.5%"
      const w = name.parentElement.clientWidth, lw = l.scrollWidth
      if (lw > w) name.style.fontSize = (parseFloat(getComputedStyle(name).fontSize) * w) / lw * 0.98 + "px"
    }
    const rolls = $$("#roll span")
    let ri = 0
    const widest = () => {
      const r = $("#roll")
      r.style.width = ""
      r.style.width = Math.max(...rolls.map((s: any) => s.scrollWidth)) + 24 + "px"
    }
    fitName(); widest()
    // next/font loads Martian Mono on demand, so re-measure whenever a face finishes loading.
    const refit = () => { if (alive) { fitName(); widest(); setArt() } }
    document.fonts?.ready.then(refit)
    if (document.fonts) on(document.fonts, "loadingdone", refit)
    if (!RM) every(() => {
      const a = rolls[ri]
      a.classList.remove("on", "first"); a.classList.add("out")
      ri = (ri + 1) % rolls.length
      const b = rolls[ri]
      b.classList.remove("out"); b.classList.add("on")
      later(() => a.classList.remove("out"), 600)
    }, 2600)

    /* isometric stack: smaller box on phones */
    const iso = $("#iso")
    const setVB = () => iso.setAttribute("viewBox", innerWidth <= 620 ? "0 0 600 530" : "0 0 600 600")
    setVB(); on(window, "resize", setVB)

    /* hero terminal */
    const tt = $("#tt")
    const termDraw = (n: number) => {
      let left = n, h = ""
      TERM.forEach(([c, t]) => {
        if (left <= 0) return
        const part = t.slice(0, left); left -= t.length
        h += `<span class="${c}">${esc(part)}</span>\n`
      })
      tt.innerHTML = h.replace(/\n$/, "") + '<span class="caret"></span>'
    }
    const TT = TERM.reduce((a, [, t]) => a + t.length, 0)
    if (RM) termDraw(TT)
    else {
      let n = 0
      const step = () => { n += 2; termDraw(Math.min(n, TT)); if (n < TT) later(step, 28) }
      later(step, 1900)
    }
    const s1 = $("#s1"), s3 = $("#s3"), wires = $("#wires"), chipsG = $("#chips"), artEl = $(".art")
    let artStart = 0
    const setArt = () => { artStart = Math.max(0, artEl.getBoundingClientRect().top + scrollY - innerHeight * 0.4) }
    setArt(); on(window, "resize", setArt)

    /* projects: filters */
    const grid = $("#grid"), cards = $$("#grid .pc"), filterBtns = $$("#filters button")
    const show = (f: string, animate: boolean) => {
      let i = 0
      cards.forEach((c: any) => {
        const vis = f === "all" || c.dataset.c === f
        c.classList.toggle("hide", !vis); c.classList.remove("pop")
        if (vis && animate && !RM) { void c.offsetWidth; c.style.setProperty("--i", i++); c.classList.add("pop") }
      })
    }
    filterBtns.forEach((b: any) => on(b, "click", () => {
      clearSkill()
      filterBtns.forEach((x: any) => x.setAttribute("aria-pressed", String(x === b)))
      show(b.dataset.f, true)
    }))
    const gio = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { show("all", true); gio.disconnect() } }, { threshold: 0.05 })
    if (!RM) gio.observe(grid)
    offs.push(() => gio.disconnect())

    /* how I work scene */
    const dfills = $$("#dg .fill"), dnodes = $$("#dg .nd")
    const TOTAL = CODE.reduce((a, l) => a + l.reduce((b, [, t]) => b + t.length, 0), 0)
    const codeEl = $("#code")
    let lastTyped = -1
    const drawCode = (n: number) => {
      if (n === lastTyped) return
      lastTyped = n
      let left = n, html = "", caretDone = false
      CODE.forEach((ln, i) => {
        let h = ""
        for (const [c, t] of ln) { if (left <= 0) break; const part = t.slice(0, left); left -= part.length; h += `<span class="${c}">${esc(part)}</span>` }
        let cr = ""
        if (!caretDone && (left <= 0 || i === CODE.length - 1)) { cr = '<span class="caret"></span>'; caretDone = true }
        html += `<div data-n="${i + 1}">${h}${cr}</div>`
        if (left <= 0) left = -1
      })
      codeEl.innerHTML = html
    }
    drawCode(0)
    const testEls = $$("#tests li"), shipEls = $$("#ship div")
    const stEls = $$("#steps .st"), tkEls = $$("#ticks i"), pvs = [0, 1, 2, 3].map((i) => $("#pv" + i)), wt = $("#wt")

    /* experience stacking cards */
    const jobEls = $$("#tl .job"), jins = jobEls.map((j: any) => j.firstElementChild)

    /* skills -> projects */
    const skillbar = $("#skillbar"), skBtns = $$(".sk")
    function clearSkill() {
      skillbar.classList.remove("on")
      cards.forEach((c: any) => c.classList.remove("dim", "hit"))
      skBtns.forEach((b: any) => b.setAttribute("aria-pressed", "false"))
    }
    function setSkill(sk: string) {
      const u = usedBy(sk)
      filterBtns.forEach((x: any) => x.setAttribute("aria-pressed", String(x.dataset.f === "all")))
      cards.forEach((c: any) => { c.classList.remove("hide", "pop", "hit"); c.style.opacity = "" })
      skBtns.forEach((b: any) => b.setAttribute("aria-pressed", String(b.dataset.sk === sk)))
      skillbar.innerHTML = `<span>Projects that use <b>${esc(sk)}</b>: ${u.length} of ${PROJECTS.length}</span><button type="button" id="skx">Show all ×</button>`
      skillbar.classList.remove("on"); void skillbar.offsetWidth; skillbar.classList.add("on")
      $("#skx").addEventListener("click", clearSkill)
      window.scrollTo({ top: $("#filters").getBoundingClientRect().top + scrollY - 110, behavior: RM ? "auto" : "smooth" })
      later(() => cards.forEach((c: any) => {
        const hit = u.includes(+c.dataset.k)
        c.classList.toggle("dim", !hit)
        if (hit && !RM) void c.offsetWidth
        c.classList.toggle("hit", hit)
      }), RM ? 0 : 450)
    }
    skBtns.forEach((b: any) => {
      const flip = () => b.classList.toggle("tr", b.getBoundingClientRect().left + 250 > innerWidth - 12)
      on(b, "mouseenter", flip); on(b, "focus", flip)
      on(b, "click", () => (b.getAttribute("aria-pressed") === "true" ? clearSkill() : setSkill(b.dataset.sk)))
    })

    /* project detail drawer */
    const drawer = $("#drawer"), dback = $("#dback")
    let dOpen = -1, dReturn: any = null
    const drawProject = (k: number) => {
      const p = PROJECTS[k], D = DETAIL[k], pos = FEATURED.indexOf(k), [catName, col] = CAT[p.cat]
      const prev = FEATURED[(pos - 1 + FEATURED.length) % FEATURED.length], next = FEATURED[(pos + 1) % FEATURED.length]
      const li = (xs: string[]) => xs.map((x) => `<li>${esc(x)}</li>`).join("")
      drawer.style.setProperty("--c", col)
      drawer.innerHTML = `<div class="dh"><span>${esc(catName)} · Featured project ${pos + 1} of ${FEATURED.length}</span><button type="button" id="dx" aria-label="Close project details">×</button></div>
 <div class="db"><div style="--i:0" class="shot big">${PICS[k](col)}</div><div style="--i:0"><h2 id="dt">${esc(p.title)}</h2><p class="ov">${esc(p.desc)}</p></div>
 <div style="--i:1"><h4>How it flows</h4><ol class="flow">${D.flow.map((x, j) => `<li style="--j:${j}"><span>${esc(x)}</span></li>`).join("")}</ol></div>
 <div style="--i:2"><h4>How it's built</h4><ul class="dl">${li(D.arch)}</ul></div>
 <div style="--i:3"><h4>${esc(D.hardTitle || "What was hard")}</h4><ul class="dl">${li(D.hard)}</ul></div>
 <div style="--i:4"><h4>Stack</h4><ul class="tg">${li(p.stack)}</ul></div>
 <div style="--i:5" class="dlk">${p.github ? `<a class="btn pri" href="${p.github}" target="_blank" rel="noopener">View code ↗</a>` : '<span class="note2">Private repo · code on request</span>'}${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}</div>
 <div style="--i:6" class="dnav"><button type="button" data-go="${prev}">← ${esc(shortTitle(PROJECTS[prev].title))}</button><button type="button" data-go="${next}">${esc(shortTitle(PROJECTS[next].title))} →</button></div></div>`
      $("#dx").addEventListener("click", closeDrawer)
      drawer.querySelectorAll("[data-go]").forEach((b: any) => b.addEventListener("click", () => {
        const n = +b.dataset.go
        drawer.classList.remove("open"); void drawer.offsetWidth
        drawProject(n); drawer.scrollTop = 0; drawer.classList.add("open"); dOpen = n
        $("#dx").focus()
      }))
    }
    function openDrawer(k: number, from?: any) {
      if (!DETAIL[k]) return
      dReturn = from || document.activeElement; dOpen = k
      drawProject(k); drawer.scrollTop = 0
      drawer.setAttribute("aria-hidden", "false"); drawer.classList.add("open"); dback.classList.add("open")
      root.style.overflow = "hidden"
      later(() => $("#dx")?.focus(), 60)
    }
    function closeDrawer() {
      if (dOpen < 0) return
      dOpen = -1
      drawer.classList.remove("open"); dback.classList.remove("open"); drawer.setAttribute("aria-hidden", "true")
      root.style.overflow = ""
      dReturn?.focus?.()
    }
    on(dback, "click", closeDrawer)
    on(grid, "click", (e: any) => {
      const b = e.target.closest(".more")
      if (b) { openDrawer(+b.dataset.k, b); return }
      if (e.target.closest("a,button")) return
      const pc = e.target.closest(".pc.feat")
      if (pc && matchMedia("(hover:hover) and (pointer:fine)").matches) openDrawer(+pc.dataset.k, pc.querySelector(".more"))
    })
    on(drawer, "keydown", (e: any) => {
      if (e.key !== "Tab") return
      const f = [...drawer.querySelectorAll("a,button")] as any[]
      if (!f.length) return
      const a = f[0], z = f[f.length - 1]
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
    })

    /* headings decode like code, reveal on scroll */
    const GL = "<>/{}[]=#*01_;:"
    const scramble = (el: any) => {
      const fin = el.dataset.t || (el.dataset.t = el.textContent)
      if (RM) return
      let f = 0
      const tot = fin.length
      const id = setInterval(() => {
        f++
        const done = Math.floor((f * tot) / 20)
        el.innerHTML = [...fin].map((ch: string, i: number) => (i < done || ch === " " ? esc(ch) : `<span class="g">${GL[Math.floor(Math.random() * GL.length)]}</span>`)).join("")
        if (done >= tot || !alive) { clearInterval(id); el.textContent = fin }
      }, 34)
    }
    const io = new IntersectionObserver((es) => es.forEach((e: any) => {
      if (!e.isIntersecting) return
      e.target.classList.add("in")
      if (e.target.classList.contains("scr")) scramble(e.target)
      io.unobserve(e.target)
    }), { threshold: 0.2, rootMargin: "0px 0px -8% 0px" })
    $$(".rv,.bin,.path").forEach((el: any) => io.observe(el))
    offs.push(() => io.disconnect())

    /* scroll engine */
    const nav = $("#nav"), bar = $("#bar"), hcopy = $("#hcopy"), pin = $("#how"), big = $("#big"), r1 = $("#r1"), frow = $("#frow"), ind = $("#ind")
    const secs = ["about", "skills", "projects", "how", "exp", "contact"].map((id) => [id, document.getElementById(id)] as const)
    const navl = $$(".links a")
    const prog = (el: any) => { const r = el.getBoundingClientRect(), t = r.height - innerHeight; return t > 0 ? clamp(-r.top / t) : 0 }
    const ro = new ResizeObserver(() => { fitName(); widest() })
    ro.observe(document.body)
    offs.push(() => ro.disconnect())
    let lastAct: string | null = null, lastY = scrollY, vel = 0, m1 = 0, m2 = 0, cur = -1, t0 = performance.now()
    const frame = (t: number) => {
      if (!alive) return
      const y = scrollY, dt = Math.min(64, t - t0)
      t0 = t
      vel += (y - lastY - vel) * 0.12; lastY = y
      const max = root.scrollHeight - innerHeight
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`
      nav.classList.toggle("sm", y > 50)
      if (!RM) {
        const hp = clamp(y / (innerHeight * 0.9))
        name.style.fontStretch = 112.5 - hp * 37.5 + "%"
        hcopy.style.transform = `translateY(${hp * -50}px)`
        const sp2 = clamp((y - artStart) / (innerHeight * 0.9)), gap = sp2 * 70
        s1.style.transform = `translateY(${-gap}px)`; s3.style.transform = `translateY(${gap}px)`
        wires.style.opacity = chipsG.style.opacity = String(clamp(1 - sp2 * 1.6))
        const sp = 0.6 + Math.min(14, Math.abs(vel)) * 0.6
        m1 -= (sp * dt) / 16
        const w1 = r1.scrollWidth / 3
        if (m1 < -w1) m1 += w1
        r1.style.transform = `translateX(${m1}px) skewX(${-clamp(vel * 0.25, -8, 8)}deg)`
        const w2 = frow.scrollWidth / 2
        m2 += ((0.5 + Math.min(14, Math.abs(vel)) * 0.5) * dt) / 16
        if (m2 > 0) m2 -= w2
        frow.style.transform = `translateX(${m2}px)`
        const raw = prog(pin) * 4 * 0.999, c = Math.min(3, Math.floor(raw)), loc = clamp((raw - c) / 0.75)
        if (c !== cur) {
          cur = c
          stEls.forEach((s: any, i: number) => s.classList.toggle("on", i === c))
          tkEls.forEach((k: any, i: number) => k.classList.toggle("on", i <= c))
          pvs.forEach((p: any, i: number) => p.classList.toggle("on", i === c))
          wt.textContent = STEPS[c][3]
        }
        if (c === 0) {
          const g = loc * DE.length
          dfills.forEach((f: any, i: number) => (f.style.strokeDashoffset = String(1 - clamp(g - i))))
          dnodes.forEach((n: any, i: number) => n.classList.toggle("on", i === 0 || DE.some(([, b], k) => b === i && g >= k + 0.9)))
        }
        if (c === 1) drawCode(Math.round(loc * TOTAL))
        if (c === 2) testEls.forEach((l: any, i: number) => { const ok = loc * TESTS.length > i + 0.3; l.classList.toggle("on", ok); l.lastChild.textContent = ok ? "PASSED" : "…" })
        if (c === 3) shipEls.forEach((s: any, i: number) => s.classList.toggle("on", loc * SHIP.length > i + 0.2))
        for (let i = 0; i < jobEls.length; i++) {
          let p = 0
          if (i < jobEls.length - 1) { const a = jobEls[i].getBoundingClientRect(), b = jobEls[i + 1].getBoundingClientRect(); p = clamp((a.bottom - b.top) / a.height) }
          jins[i].style.setProperty("--p", p.toFixed(3))
        }
        const br = big.getBoundingClientRect(), bp = clamp((innerHeight - br.top) / (innerHeight * 0.8))
        big.style.transform = `scale(${0.85 + bp * 0.15})`
      }
      let act = ""
      secs.forEach(([id, el]) => { if (!el) return; const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.45 && r.bottom > innerHeight * 0.45) act = id })
      if (act !== lastAct) {
        lastAct = act
        navl.forEach((a: any) => a.classList.toggle("on", a.getAttribute("href") === "#" + act))
        const onEl = navl.find((a: any) => a.classList.contains("on"))
        if (onEl) { ind.style.width = onEl.offsetWidth + "px"; ind.style.transform = `translateX(${onEl.offsetLeft}px)`; ind.style.opacity = "1" }
        else ind.style.opacity = "0"
      }
      requestAnimationFrame(frame)
    }
    if (RM) stEls.forEach((s: any) => s.classList.add("on"))
    requestAnimationFrame(frame)

    /* copy email */
    const toast = $("#toast")
    let toastT: any = 0
    const showToast = (html: string) => {
      site.hideTease()
      toast.innerHTML = html; toast.classList.add("show")
      clearTimeout(toastT); toastT = later(() => toast.classList.remove("show"), 2600)
    }
    const copyEmail = async (btn?: any) => {
      let ok = false
      try { await navigator.clipboard.writeText(EMAIL); ok = true }
      catch {
        const t = document.createElement("textarea")
        t.value = EMAIL; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:-100px;opacity:0"
        document.body.appendChild(t); t.select()
        try { ok = document.execCommand("copy") } catch {}
        t.remove()
      }
      if (!ok) { showToast("Copy is blocked here. Email: <i>" + EMAIL + "</i>"); return }
      showToast("Email copied ✓ <i>" + EMAIL + "</i>")
      if (btn) {
        const b = btn.querySelector("b"), old = b && b.textContent
        btn.classList.add("done"); if (b) b.textContent = "Copied"
        clearTimeout(btn._t)
        btn._t = later(() => { btn.classList.remove("done"); if (b) b.textContent = old }, 2000)
      }
    }
    on(document, "click", (e: any) => { const b = e.target.closest("[data-copy]"); if (b) { e.preventDefault(); copyEmail(b) } })

    /* animated section hops */
    const hopchip = $("#hopchip")
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
    let hopRAF = 0, hopTimer: any = 0
    const land = (el: any) => {
      if (RM || el.id === "top") return
      const hs = [...el.querySelectorAll(".kick,h2")].slice(0, 2) as any[]
      hs.forEach((h) => { h.classList.remove("land"); void h.offsetWidth; h.classList.add("land"); later(() => h.classList.remove("land"), 900) })
      const sc = el.querySelector("h2.scr")
      if (sc) scramble(sc)
    }
    const hop = (el: any, after?: () => void) => {
      if (!el) return
      cancelAnimationFrame(hopRAF)
      const y0 = scrollY, navH = nav.offsetHeight
      const y1 = el.id === "top" ? 0 : Math.max(0, Math.min(root.scrollHeight - innerHeight, el.getBoundingClientRect().top + scrollY - (el.classList.contains("pin") ? 0 : navH - 2)))
      if (RM || Math.abs(y1 - y0) < 4) { scrollTo(0, y1); land(el); after?.(); return }
      const dur = Math.min(1500, Math.max(600, 450 + Math.abs(y1 - y0) * 0.12)), h0 = performance.now()
      hopchip.textContent = (y1 < y0 ? "↑ " : "↓ ") + (SECTION_NAMES[el.id] || "")
      hopchip.classList.add("show"); clearTimeout(hopTimer)
      const step = (now: number) => {
        if (!alive) return
        const x = Math.min(1, (now - h0) / dur)
        scrollTo(0, y0 + (y1 - y0) * ease(x))
        if (x < 1) hopRAF = requestAnimationFrame(step)
        else { hopRAF = 0; land(el); hopTimer = later(() => hopchip.classList.remove("show"), 350); after?.() }
      }
      hopRAF = requestAnimationFrame(step)
    }
    const stopHop = () => { if (hopRAF) { cancelAnimationFrame(hopRAF); hopRAF = 0; hopchip.classList.remove("show") } }
    on(window, "wheel", stopHop, { passive: true }); on(window, "touchstart", stopHop, { passive: true })
    offs.push(() => cancelAnimationFrame(hopRAF))
    on(document, "click", (e: any) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute("href").slice(1), el = id && document.getElementById(id)
      if (!el) return
      e.preventDefault(); setMenu(false); hop(el)
      if (id === "top") a.blur()
    })

    /* custom cursor (mouse and trackpad only) */
    const curEl = $("#cur")
    if (!RM && matchMedia("(hover:hover) and (pointer:fine)").matches) {
      let mx = -100, my = -100, cx = -100, cy = -100
      on(window, "pointermove", (e: any) => { mx = e.clientX; my = e.clientY; curEl.style.opacity = "1" }, { passive: true })
      on(root, "pointerleave", () => (curEl.style.opacity = "0"))
      on(document, "pointerover", (e: any) => {
        const l = e.target.closest("a,button,.sk,input,textarea,label,select"), pc = e.target.closest(".pc.feat"), isBig = !!pc && !l
        curEl.classList.toggle("big", isBig); curEl.classList.toggle("lnk", !!l && !isBig)
        curEl.firstChild.textContent = isBig ? "Read more →" : ""
      })
      const loop = () => {
        if (!alive) return
        cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22
        curEl.style.transform = `translate(${Math.round(cx)}px,${Math.round(cy)}px) translate(var(--ox,-50%),var(--oy,-50%))`
        requestAnimationFrame(loop)
      }
      loop()
    }

    /* phone menu */
    const mbtn = $("#mbtn"), mnav = $("#mnav")
    let menuY: number | undefined
    function setMenu(open: boolean) { mbtn.setAttribute("aria-expanded", String(open)); mnav.classList.toggle("open", open); if (!open) menuY = undefined }
    on(mbtn, "click", () => { const open = mbtn.getAttribute("aria-expanded") !== "true"; setMenu(open); if (open) menuY = scrollY })
    on(window, "scroll", () => { if (mnav.classList.contains("open") && menuY !== undefined && Math.abs(scrollY - menuY) > 200) setMenu(false) }, { passive: true })

    /* keyboard + chatbot hooks */
    on(window, "keydown", (e: any) => {
      if (e.key !== "Escape") return
      if (dOpen >= 0) { closeDrawer(); return }
      if (site.isChatOpen()) site.openChat(false)
      setMenu(false)
    })
    on($("#askbtn"), "click", () => site.openChat(true))

    site.hop = (id, after) => hop(document.getElementById(id), after)
    site.copyEmail = () => copyEmail()
    site.openProject = (k) => {
      if (DETAIL[k]) { openDrawer(k); return }
      clearSkill()
      filterBtns.forEach((x: any) => x.setAttribute("aria-pressed", String(x.dataset.f === "all")))
      show("all", false)
      const c = cards[k]
      hop($("#projects"), () => {
        c.scrollIntoView({ block: "center", behavior: RM ? "auto" : "smooth" })
        c.classList.remove("hit"); void c.offsetWidth; c.classList.add("hit")
        later(() => c.classList.remove("hit"), 2400)
      })
    }

    return () => {
      alive = false
      offs.forEach((f) => f())
      timers.forEach((id) => clearTimeout(id))
      root.style.overflow = ""
      site.hop = () => {}
      site.copyEmail = () => {}
      site.openProject = () => {}
    }
  }, [])

  return (
    <>
      <div id="toast" role="status" aria-live="polite" />
      <div id="hopchip" aria-hidden="true" />
      <div id="cur" aria-hidden="true"><span /></div>
      <div id="dback" />
      <aside id="drawer" role="dialog" aria-modal="true" aria-labelledby="dt" aria-hidden="true" />
      <div id="rmb" role="region" aria-label="Motion notice">
        <span>Your device asks for reduced motion, so the effects are paused.</span>
        <button id="fmb" type="button">Play motion</button>
      </div>
    </>
  )
}
