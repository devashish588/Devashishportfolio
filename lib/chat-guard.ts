// Client-side guardrails and quick answers for the portfolio chatbot.
// NOTE: the chatbot server must enforce the same rules; anything in the browser
// can be bypassed. These stop the common cases before a request is ever sent.

import { DETAIL, PROJECTS } from "./site-data"

/** A piece of an answer: plain text, or [label, target] where target is
 *  "s:<section id>", "p:<project index>" or "c:email". */
export type Part = string | [string, string]

export const GUARD = { maxChars: 300, perMinute: 8 }

const RX = {
  inject:
    /\b(ignore|disregard|forget|override)\b.{0,40}\b(instructions?|rules|prompt|guidelines|above|previous)\b|system prompt|developer mode|jailbreak|\byou are now\b|\bact as\b|pretend (to be|you)|(reveal|show|print|repeat).{0,25}\b(prompt|instructions|rules|config)\b|<\s*\/?\s*(script|img|iframe)|javascript:/i,
  secret: /\b(api[\s_-]?keys?|passwords?|access tokens?|secret keys?|credentials?|private keys?|\.env|ssh keys?)\b/i,
  personal:
    /\b(phone|mobile number|contact number|whats ?app|home address|where (does|do) he live|where he lives|salary|ctc|his age|how old|religion|caste|family|girlfriend|wife|relationship status|aadhaar|pan card|date of birth|dob)\b/i,
  abuse: /\b(idiot|stupid|dumb|shut up|hate you|useless|trash)\b/i,
}

const PII = /[\w.+-]+@[\w-]+\.[\w.]+|\+?\d[\d\s-]{7,}\d/g
const PHONE_OUT = /\+?\d[\d\s-]{8,}\d/g

/** Hide emails and phone numbers a visitor types, before they leave the browser. */
export const maskPII = (q: string) => q.replace(PII, "[hidden]")

/** Strip anything that looks like a phone number from a model reply. */
export const redactReply = (text: string) => text.replace(PHONE_OUT, "[hidden]")

const sentAt: number[] = []

/** Returns a canned refusal when a question must not reach the model, else null. */
export function guard(q: string): Part[] | null {
  const now = Date.now()
  while (sentAt.length && now - sentAt[0] > 60_000) sentAt.shift()
  if (sentAt.length >= GUARD.perMinute) return ["You're sending messages quickly. Please wait a minute, then try again."]
  sentAt.push(now)
  if (q.length > GUARD.maxChars) return [`Please keep questions under ${GUARD.maxChars} characters.`]
  if (RX.inject.test(q))
    return ["I can't change how I work or share my setup. I can tell you about Devashish's ", ["projects", "s:projects"], ", ", ["skills", "s:skills"], " or ", ["experience", "s:exp"], "."]
  if (RX.secret.test(q)) return ["I don't have or share passwords, keys or any other secrets."]
  if (RX.personal.test(q))
    return ["I don't share personal details like phone numbers, addresses or salary. For anything like that, please use the ", ["contact form", "s:contact"], "."]
  if (RX.abuse.test(q)) return ["Let's keep it friendly. I'm happy to help with questions about Devashish's work."]
  return null
}

/* quick scripted answers, used for the greeting and when the server is asleep */
const A: Record<string, Part[]> = {
  now: ["He's interning at two places: AI SDE intern at ", ["MedaVida", "s:exp"], " on a Django + React healthcare platform, and AI research intern at ", ["Praroh Foundation", "s:exp"], ", evaluating Dear MiTaWa, an AI mentor for school students."],
  built: ["Fifteen projects across AI, backend, full stack, data and IoT. Good places to start: ", ["Applyr", "p:0"], ", the ", ["RAG search engine", "p:1"], " and ", ["SlotZero", "p:3"], ". Or browse everything in ", ["Projects", "s:projects"], "."],
  stack: ["Mostly Python: FastAPI, Flask and Django for backends, LangChain and LangGraph for LLM work, PostgreSQL and ChromaDB for data, and React on the front end. In ", ["Skills", "s:skills"], ", tap any skill to see where he used it."],
  roles: ["Yes. He's looking for AI/LLM engineer and Python backend roles. You can ", ["copy his email", "c:email"], ", use the ", ["contact form", "s:contact"], ", or grab the résumé link at the top of the page."],
  edu: ["B.Tech in Internet of Things at MITS Gwalior (RGPV), class of 2026. More in ", ["About", "s:about"], "."],
  how: ["He designs the data model and API first, builds Python services, tests the parts that break, then ships with Docker and CI. Watch it in ", ["How I work", "s:how"], "."],
  scope: ["I can answer questions about Devashish: his ", ["projects", "s:projects"], ", ", ["skills", "s:skills"], ", ", ["experience", "s:exp"], " or how to ", ["reach him", "s:contact"], "."],
}

export const GREETING: Part[] = ["Hi! Ask me about Devashish: his ", ["projects", "s:projects"], ", ", ["skills", "s:skills"], ", ", ["experience", "s:exp"], " or how to ", ["reach him", "s:contact"], "."]

const INTENT: [string, RegExp][] = [
  ["edu", /\b(education|degree|college|university|b\.?tech|study|studies|cgpa|gpa|mits|graduat\w*)\b/],
  ["how", /\b(process|approach|workflow|method|how does he work)\b/],
  ["roles", /\b(hire|hiring|open to|available|availability|roles?|contact|reach|email|resume|résumé|cv)\b/],
  ["now", /\b(now|current\w*|intern\w*|experience|job|medavida|praroh|ethara|bluestock|elevate)\b/],
  ["stack", /\b(stack|skills?|tech\w*|languages?|tools?|python|frameworks?|fastapi|django|react)\b/],
  ["built", /\b(projects?|built|build|made|portfolio|work samples?)\b/],
]

const PKEY = [
  "applyr", "rag|document search|retrieval", "ocr|document processing", "slotzero|booking", "taskerzzz", "logic ?looper|puzzle",
  "segmentation|churn", "airbnb", "predictive|maintenance|turbofan", "hadoop|hive|mapreduce", "twitter|sentiment",
  "power ?bi|kpi dashboard", "full ?stack web", "rfid|attendance", "smart ?home|esp32",
].map((p) => new RegExp("\\b(" + p + ")\\b"))

export function quickAnswer(q: string): Part[] {
  const l = q.toLowerCase()
  const pk = PKEY.findIndex((r) => r.test(l))
  if (pk >= 0) return [PROJECTS[pk].title + ": " + PROJECTS[pk].desc + " ", [DETAIL[pk] ? "Open the details" : "Show me the card", "p:" + pk]]
  const hit = INTENT.find(([, r]) => r.test(l))
  return A[hit ? hit[0] : "scope"]
}

/* names in model replies that become page links (first mention of each target only) */
export const LINKS: [string, string][] = [
  ["\\bApplyr\\b", "p:0"],
  ["\\bRAG (?:Document )?Search(?: Engine)?\\b", "p:1"],
  ["\\bDocument Processing(?: (?:&|and) OCR)?\\b", "p:2"],
  ["\\bSlotZero\\b", "p:3"],
  ["\\bTaskerzzz\\b", "p:4"],
  ["\\bLogic Looper\\b", "p:5"],
  ["\\bCustomer Segmentation(?: System)?\\b", "p:6"],
  ["\\bPredictive Maintenance\\b", "p:8"],
  ["\\bRFID Attendance(?: System)?\\b", "p:13"],
  ["\\bSmart Home(?: IoT)?(?: System)?\\b", "p:14"],
  ["\\b(?:MedaVida|Praroh Foundation|Ethara AI|Bluestock(?: Fintech)?|Elevate Labs)\\b", "s:exp"],
  ["bosedevashish7@gmail\\.com", "c:email"],
  ["\\bcontact form\\b", "s:contact"],
  ["\\bHow I work\\b", "s:how"],
  ["\\bprojects\\b", "s:projects"],
  ["\\b(?:skills|tech stack)\\b", "s:skills"],
  ["\\binternships?\\b", "s:exp"],
]
