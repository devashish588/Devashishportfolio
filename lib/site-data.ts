// All portfolio content in one place. The page markup, the scroll engine and
// the chatbot's page links read from here.

export const EMAIL = "bosedevashish7@gmail.com"
export const RESUME = "/Resume_latest.pdf"
export const GITHUB = "https://github.com/devashish588"
export const LINKEDIN = "https://linkedin.com/in/devashish-bose-bb044223a"

const GH = "https://github.com/devashish588/"

export type CatKey = "ai" | "be" | "fs" | "data" | "iot"
export const CAT: Record<CatKey, [string, string]> = {
  ai: ["AI & LLM", "#97d4ff"],
  be: ["Backend", "#b0fff4"],
  fs: ["Full stack", "#ffdcbd"],
  data: ["Data & ML", "#ffde00"],
  iot: ["IoT", "#ffcbc8"],
}

export interface Project {
  title: string
  cat: CatKey
  desc: string
  tags: string[]
  github: string
  live: string
  featured: boolean
  stack: string[]
}

export const PROJECTS: Project[] = [
  {
    title: "Applyr: AI job application agent",
    cat: "ai",
    desc: "A LangGraph multi-agent pipeline that finds jobs, matches them to a résumé with an explained score and drafts outreach. Nothing is sent until a person approves it.",
    tags: ["LangGraph", "Flask", "PostgreSQL", "React"],
    github: GH + "Applyr",
    live: "",
    featured: true,
    stack: ["Python", "LangGraph", "Flask", "PostgreSQL", "React", "Groq", "OpenRouter", "Gemini", "SSE", "pytest", "REST APIs"],
  },
  {
    title: "RAG Document Search Engine",
    cat: "ai",
    desc: "Combines vector search with keyword search, reranks the results and answers with citations. It declines to answer when the evidence is weak.",
    tags: ["FastAPI", "LangChain", "ChromaDB", "BM25"],
    github: GH + "RAG-Doc-Search",
    live: "",
    featured: true,
    stack: ["Python", "FastAPI", "LangChain", "RAG", "ChromaDB", "Embeddings", "BM25", "RRF", "Cross-Encoder", "Recall@k", "MRR", "NDCG", "Docker"],
  },
  {
    title: "Document Processing & OCR",
    cat: "ai",
    desc: "Turns scanned documents into structured data: image clean-up, swappable OCR engines, classification and field extraction with confidence flags.",
    tags: ["FastAPI", "OpenCV", "Tesseract", "EasyOCR"],
    github: GH + "Enterprise-Document-Processing-OCR-Platform",
    live: "",
    featured: true,
    stack: ["Python", "FastAPI", "OpenCV", "Tesseract", "EasyOCR", "scikit-learn", "Alembic", "JWT", "REST APIs", "Docker"],
  },
  {
    title: "SlotZero: appointment booking",
    cat: "be",
    desc: "A booking app built at the MedaVida hackathon, designed so two people can never take the same slot, across time zones and repeated requests.",
    tags: ["FastAPI", "SQLite", "Jinja2", "pytest"],
    github: GH + "SlotZero",
    live: "https://slot-zero-pied.vercel.app/",
    featured: true,
    stack: ["Python", "FastAPI", "SQLite", "Jinja2", "pytest"],
  },
  {
    title: "Taskerzzz",
    cat: "fs",
    desc: "A role-based collaboration platform with separate admin and tasker views, JWT login, task deadlines and overdue monitoring.",
    tags: ["React", "Node.js", "PostgreSQL", "Prisma"],
    github: GH + "Taskerzzz",
    live: "", // Railway app was removed ("Application not found"); add the new URL when redeployed
    featured: true,
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "REST APIs"],
  },
  {
    title: "Logic Looper",
    cat: "fs",
    desc: "A daily puzzle platform for developers that works offline, syncs progress when it reconnects and tracks streaks on an activity heatmap.",
    tags: ["React", "Node.js", "PostgreSQL", "IndexedDB"],
    github: GH + "Logic_looper",
    live: "https://logic-looper-nine.vercel.app/",
    featured: true,
    stack: ["React", "Node.js", "PostgreSQL", "IndexedDB", "REST APIs", "JWT"],
  },
  {
    title: "Customer Segmentation System",
    cat: "data",
    desc: "Groups customers by how recently, how often and how much they buy, flags who may leave, and shows it in a dashboard.",
    tags: ["Django", "scikit-learn", "K-Means", "Pandas"],
    github: GH + "Customer_Segmentation_System",
    live: "",
    featured: false,
    stack: ["Python", "Django", "scikit-learn", "K-Means", "RFM", "Pandas"],
  },
  {
    title: "Airbnb Data Analysis",
    cat: "data",
    desc: "Price prediction for Airbnb listings with a Random Forest model, exploratory analysis and an ETL pipeline for the raw data.",
    tags: ["Python", "Random Forest", "EDA", "ETL"],
    github: GH + "Airbnb_Analysis",
    live: "",
    featured: false,
    stack: ["Python", "Random Forest", "EDA", "ETL"],
  },
  {
    title: "Predictive Maintenance",
    cat: "data",
    desc: "Predicts engine failures from NASA turbofan sensor data so maintenance can be planned before a breakdown.",
    tags: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    github: GH + "Predictive_Maintenance_using-Sensor-Data",
    live: "",
    featured: false,
    stack: ["Python", "scikit-learn", "Pandas", "Streamlit"],
  },
  {
    title: "Big Data Analysis with Hadoop",
    cat: "data",
    desc: "Processes large datasets with HDFS and MapReduce, queries them with Hive and charts the KPIs in Tableau.",
    tags: ["Hadoop", "Hive", "Python", "Tableau"],
    github: "", // no such repo on the account
    live: "",
    featured: false,
    stack: ["Hadoop", "Python", "Hive", "Tableau"],
  },
  {
    title: "Twitter Sentiment Analysis",
    cat: "data",
    desc: "A sentiment pipeline for tweets: text clean-up, feature engineering and a tuned classifier for emotion detection.",
    tags: ["Python", "scikit-learn", "NLTK", "Pandas"],
    github: GH + "Twitter-sentiment-analysis",
    live: "",
    featured: false,
    stack: ["Python", "scikit-learn", "NLTK", "Pandas"],
  },
  {
    title: "Data Visualization Dashboard",
    cat: "data",
    desc: "Interactive Power BI dashboards from PwC's virtual internship, showing key performance indicators and business insights.",
    tags: ["Power BI", "Excel", "DAX", "SQL"],
    github: GH + "Sales-Trend-Analysis-SQL",
    live: "",
    featured: false,
    stack: ["Power BI", "Excel", "DAX", "SQL"],
  },
  {
    title: "Full Stack Web Application",
    cat: "fs",
    desc: "Responsive websites with user authentication, content management and a complete backend.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    github: "", // no such repo on the account
    live: "",
    featured: false,
    stack: ["HTML", "CSS", "JavaScript", "Node.js"],
  },
  {
    title: "RFID Attendance System",
    cat: "iot",
    desc: "A real-time attendance system with Arduino and RFID readers that writes each scan straight to a database.",
    tags: ["Arduino", "C++", "RFID", "MySQL"],
    github: GH + "Automated-Attendance-System-Using-RFID",
    live: "",
    featured: false,
    stack: ["Arduino", "C++", "RFID", "MySQL"],
  },
  {
    title: "Smart Home IoT System",
    cat: "iot",
    desc: "An ESP32 smart home system with a mobile app to monitor and control lights, temperature and security.",
    tags: ["ESP32", "Arduino", "React Native", "Firebase"],
    github: "", // no such repo on the account
    live: "",
    featured: false,
    stack: ["ESP32", "Arduino", "React Native", "Firebase"],
  },
]

export interface Detail {
  flow: string[]
  arch: string[]
  hard: string[]
  hardTitle?: string
}

/* deeper write-ups for the featured projects (architecture and challenge notes, no numbers) */
export const DETAIL: Record<number, Detail> = {
  0: {
    flow: ["Job search", "LLM extraction", "Résumé match", "Outreach draft", "Human approval"],
    arch: [
      "LangGraph discovery agent with typed shared state, feeding a multi-agent pipeline",
      "Explainable match score, human approval gates and a full application lifecycle",
      "LLM gateway across Groq, OpenRouter and Gemini with bounded retries, backoff and automatic fallback",
      "Flask REST API with SSE progress streams and PostgreSQL locks",
    ],
    hard: [
      "Keeping the pipeline reliable when any single LLM provider fails",
      "Streaming live pipeline progress to the dashboard over SSE",
      "Preventing duplicate or conflicting applications with PostgreSQL locks",
    ],
  },
  1: {
    flow: ["Query", "Vector + BM25", "RRF fusion", "Rerank", "Cited answer"],
    arch: [
      "Hybrid retrieval: dense search in ChromaDB plus BM25, fused with weighted Reciprocal Rank Fusion",
      "Cross-encoder reranking on the fused candidates",
      "Citation verification (embedding and lexical overlap) with a confidence score that abstains on weak evidence",
      "Retrieval evaluation harness (Recall@k, MRR, NDCG) on a golden question set",
    ],
    hard: [
      "Balancing semantic and exact-term matches in one ranked list",
      "Deciding when evidence is too weak to answer instead of hallucinating",
      "Measuring retrieval quality objectively rather than by eye",
    ],
  },
  2: {
    flow: ["Scan", "OpenCV clean-up", "OCR engine", "Classify", "Extract fields"],
    arch: [
      "OpenCV preprocessing with swappable Tesseract and EasyOCR engines",
      "scikit-learn document classification and TF-IDF search",
      "Regex field extraction with per-field confidence and validation flags",
      "REST API with JWT auth, audit logging and Alembic migrations",
    ],
    hard: [
      "Getting reliable text out of noisy scans before extraction",
      "Flagging low-confidence fields instead of silently trusting them",
      "Keeping OCR engines interchangeable behind one interface",
    ],
  },
  3: {
    flow: ["Pick a slot", "Convert to UTC", "Lock + revalidate", "Idempotency check", "Booked"],
    arch: [
      "Times stored in UTC with DST-safe IANA timezone conversion",
      "Slots revalidated inside SQLite BEGIN IMMEDIATE transactions",
      "Idempotency keys so retried requests never double-book",
      "Server-rendered UI with FastAPI and Jinja2",
    ],
    hard: [
      "Preventing double bookings under concurrent requests",
      "Handling daylight-saving transitions correctly across timezones",
      "Shipping a complete, tested MVP within a hackathon",
    ],
  },
  4: {
    flow: ["JWT login", "Role check", "Task APIs", "Prisma + Postgres", "Live dashboard"],
    arch: [
      "JWT authentication with role-based access control",
      "Separate Admin and Tasker workflows",
      "CRUD APIs for project and task management",
      "Normalised PostgreSQL schema with Prisma ORM",
      "Deadline tracking with an overdue-monitoring dashboard",
    ],
    hardTitle: "Roadmap",
    hard: [
      "Done: core task platform and role-based access",
      "Planned: AI-powered smart features",
      "Planned: team collaboration",
      "Planned: analytics and insights dashboard",
    ],
  },
  5: {
    flow: ["Daily puzzle", "Solve offline", "IndexedDB", "Sync on reconnect", "Streak heatmap"],
    arch: [
      "React SPA with component-driven state management",
      "Offline-first sync engine between IndexedDB and PostgreSQL",
      "REST API with a JWT authentication flow",
      "SVG activity heatmap in the style of GitHub's",
    ],
    hard: [
      "Designing two-way sync between IndexedDB and PostgreSQL",
      "Rendering a full year of activity as a fast SVG heatmap",
      "Building a scalable achievement and progress-tracking system",
    ],
  },
}

export const FEATURED = Object.keys(DETAIL).map(Number)

export const JOBS: { company: string; role: string; when: string; now: boolean; color: string; points: string[] }[] = [
  {
    company: "MedaVida",
    role: "AI SDE Intern",
    when: "Nov 2026 – Present",
    now: true,
    color: "#b0fff4",
    points: [
      "Working on a healthcare platform (Django + React) with practice, supplier, credentialing and admin portals",
      "Researched payment-gateway integration and wrote the team briefing, with a staged rollout plan",
      "Resolving Jira tickets with Claude Code, through code review and QA on staging to production",
    ],
  },
  {
    company: "Praroh Foundation",
    role: "AI Research and Implementation Intern",
    when: "Nov 2026 – Present",
    now: true,
    color: "#ffde00",
    points: [
      "Working on Dear MiTaWa, an AI mentor that helps students in Grades 9–12 and first year reason through textbooks",
      "Evaluating the prototype against its principles: textbook-grounded answers, safety, guiding questions",
      "Defining student problem statements to steer evaluation and training",
    ],
  },
  {
    company: "Ethara AI",
    role: "LLM Post-Trainer Intern",
    when: "Feb 2026 – Jun 2026",
    now: false,
    color: "#97d4ff",
    points: [
      "Evaluated LLM outputs daily for RLHF and SFT, flagging hallucinations and instruction-following failures",
      "Wrote and refined prompts and annotated responses to build post-training data",
      "Diagnosed recurring failure modes that shaped dataset curation",
    ],
  },
  {
    company: "Bluestock Fintech",
    role: "Full Stack Developer Intern",
    when: "Jan 2026 – Mar 2026",
    now: false,
    color: "#ffdcbd",
    points: [
      "Shipped Taskerzzz end to end, with JWT authentication and role-based access",
      "Built task assignment, deadline tracking and an overdue-monitoring dashboard",
      "Designed a normalised PostgreSQL schema with Prisma",
    ],
  },
  {
    company: "Elevate Labs",
    role: "Data Analyst Intern",
    when: "Jul 2025 – Oct 2025",
    now: false,
    color: "#ffcbc8",
    points: [
      "Processed large datasets with Pandas and NumPy for business insights",
      "Built Power BI dashboards for stakeholder KPI tracking",
      "Named Best Performer of the internship cohort",
    ],
  },
]

export const BINS: [string, string, string[]][] = [
  ["AI & LLM engineering", "#97d4ff", ["Python", "LangChain", "LangGraph", "RAG", "Embeddings", "BM25 + RRF", "Reranking", "Vector search", "HuggingFace"]],
  ["Backend systems", "#b0fff4", ["FastAPI", "Flask", "Django", "Node.js", "Express", "REST APIs", "SSE", "JWT", "Pydantic", "SQLAlchemy", "Prisma"]],
  ["Evaluation & testing", "#ffde00", ["RLHF", "SFT", "Prompt engineering", "Hallucination analysis", "Recall@k", "MRR", "NDCG", "pytest"]],
  ["Data, infra & frontend", "#ffdcbd", ["PostgreSQL", "ChromaDB", "FAISS", "Pandas", "OpenCV", "Docker", "GitHub Actions", "React", "TypeScript"]],
]

const ALIAS: Record<string, string[]> = {
  "BM25 + RRF": ["bm25", "rrf"],
  Reranking: ["cross-encoder"],
  "Vector search": ["chromadb", "faiss"],
}

/** Indexes of the projects whose full stack uses this skill. */
export const usedBy = (skill: string) => {
  const terms = (ALIAS[skill] || [skill]).map((x) => x.toLowerCase())
  return PROJECTS.map((p, k) => (p.stack.some((x) => terms.includes(x.toLowerCase())) ? k : -1)).filter((k) => k >= 0)
}

export const shortTitle = (t: string) =>
  t.split(":")[0].replace(" Document Search Engine", " search").replace("Document Processing & OCR", "Document OCR")

export const TECH: [string, string][] = [
  ["Python", "#97d4ff"], ["FastAPI", "#b0fff4"], ["LangGraph", "#ffdcbd"], ["LangChain", "#ffde00"], ["PostgreSQL", "#ffcbc8"],
  ["ChromaDB", "#97d4ff"], ["Docker", "#b0fff4"], ["React", "#ffdcbd"], ["Django", "#ffde00"], ["pytest", "#ffcbc8"],
]

export const ROLES = ["AI/LLM engineering", "Python backends", "RAG and agents", "LLM evaluation"]

export const TERM: [string, string][] = [
  ["p", "$ whoami"],
  ["o", "→ ai-llm-engineer + python-backend"],
  ["p", "$ status"],
  ["ok", "● available for opportunities"],
]

export const STEPS: [string, string, string, string][] = [
  ["01", "Design", "I sketch the data model and the API contract first, so every part has a clear job before any code exists.", "design.sketch"],
  ["02", "Build", "Python services with FastAPI, Flask or Django, and LangGraph when an agent needs state and steps.", "service.py"],
  ["03", "Test", "pytest around the parts that break: auth, concurrency, retries and what the model returns.", "pytest"],
  ["04", "Ship", "Docker images, CI checks and a deploy to Railway, Render or Vercel, then I watch it run.", "deploy.log"],
]

export const DN = [
  { x: 80, y: 50, t: "Client" }, { x: 260, y: 50, t: "API" }, { x: 440, y: 50, t: "Auth" },
  { x: 260, y: 190, t: "Agent" }, { x: 100, y: 330, t: "Database" }, { x: 420, y: 330, t: "LLM" },
]
export const DE: [number, number][] = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5]]

export const CODE: [string, string][][] = [
  [["tc", "# service.py"]],
  [["tk", "from "], ["p", "fastapi "], ["tk", "import "], ["p", "FastAPI"]],
  [["p", ""]],
  [["p", "app = "], ["tf", "FastAPI"], ["p", "()"]],
  [["p", ""]],
  [["p", "@app."], ["tf", "post"], ["p", "("], ["ts", '"/runs"'], ["p", ")"]],
  [["tk", "async def "], ["tf", "start_run"], ["p", "(req: RunRequest):"]],
  [["p", "    state = "], ["tk", "await "], ["p", "graph."], ["tf", "ainvoke"], ["p", "(req.input)"]],
  [["p", "    "], ["tk", "if "], ["p", "state["], ["ts", '"needs_review"'], ["p", "]:"]],
  [["p", "        "], ["tk", "return "], ["p", "{"], ["ts", '"status"'], ["p", ": "], ["ts", '"waiting"'], ["p", "}"]],
  [["p", "    "], ["tk", "return "], ["p", "{"], ["ts", '"status"'], ["p", ": "], ["ts", '"done"'], ["p", "}"]],
]

export const TESTS = [
  "test_rejects_expired_token", "test_two_users_one_slot", "test_retry_is_idempotent",
  "test_answer_has_citations", "test_agent_waits_for_review", "test_sync_after_offline",
]

export const SHIP: [string, string][] = [["Build Docker image", ""], ["Run CI checks", ""], ["Deploy", ""], ["Live and monitored", "live"]]

export const SECTION_NAMES: Record<string, string> = {
  top: "Top", about: "About", skills: "Skills", projects: "Projects", how: "How I work", exp: "Experience", contact: "Contact",
}
