/* Portfolio configuration, career history, projects, and technical stack data. */
export interface Item { id:string; index:string; railTitle:string; railSub:string; shortLabel:string; status:string; isLive?:boolean; period:string; domain:string; accent:string; accentSoft:string; title:string; subtitle:string; telemetry?:{k:string;v:string}[]; summary?:string; bullets?:string[]; quickJumps?:{label:string;mode?:string;action?:string;href?:string;accent?:boolean}[]; ledger?:{k:string;v:string}[]; proofRows?:{skill:string;detail:string;proof:string}[]; isContactLedger?:boolean; isContactForm?:boolean; traceLabel?:string; traceText?:string; stack?:string[]; [k:string]:unknown }
export const CONFIG = {
  "portfolioUrl": "https://sk7312.vercel.app/",
  "resumePdfUrl": "/Satyendra_Kumar_Resume.pdf",
  "resumeFileName": "Satyendra_Kumar_Resume.pdf",
  "avatarUrl": "https://github.com/Satya522.png",
  "web3formsAccessKey": "",
  "email": "dev.sk7312@gmail.com",
  "phoneDisplay": "+91 9792611402",
  "phoneE164": "919792611402",
  "githubUrl": "https://github.com/Satya522",
  "linkedinUrl": "https://linkedin.com/in/satyendra7312",
  "leetcodeUrl": "https://leetcode.com/Satya522",
  "hackerrankUrl": "https://www.hackerrank.com/profile/Satya522",
  "gfgUrl": "https://www.geeksforgeeks.org/user/satyendra7312/",
  "twitterUrl": "https://x.com/Satyend7312",
  "awsCredlyUrl": "https://www.credly.com/",
  "hiringLogistics": {
    "noticePeriod": "Immediate / 15-Day Notice",
    "locations": "Mumbai · Thane · Pune · Bengaluru · Remote",
    "targetRoles": "Java Full-Stack · Backend SDE-1 · Next.js + AI"
  },
  "projects": {
    "job-hunter": {
      "liveDemo": "",
      "previewImage": "/previews/job-hunter-preview.svg",
      "repoUrl": "https://github.com/Satya522/JOB-HUNTER"
    },
    "typeforge": {
      "liveDemo": "",
      "previewImage": "/previews/typeforge-dashboard.png",
      "repoUrl": "https://github.com/Satya522/TypeForge"
    },
    "codetrace": {
      "liveDemo": "",
      "previewImage": "/previews/codetrace-hero.jpg",
      "repoUrl": "https://github.com/Satya522/CodeTrace"
    },
    "codeorbit": {
      "liveDemo": "https://codeorbit-xi.vercel.app",
      "previewImage": "/previews/codeorbit-playground.jpg",
      "repoUrl": "https://github.com/Satya522/codeorbit"
    },
    "mcp-assistant": {
      "liveDemo": "",
      "previewImage": "/previews/mcp-assistant.svg",
      "repoUrl": ""
    },
    "ai-workflow": {
      "liveDemo": "",
      "previewImage": "/previews/ai-workflow.svg",
      "repoUrl": ""
    },
    "nocode-dashboard": {
      "liveDemo": "",
      "previewImage": "/previews/nocode-dashboard.svg",
      "repoUrl": ""
    }
  }
};
export const HEADLINES: Record<string,string> = {
  "about": "Java <em>Full-Stack</em> <span class=\"muted-span\">Developer.</span>",
  "experience": "Built through <em>real work</em> <span class=\"muted-span\">across ops, QA &amp; teaching.</span>",
  "projects": "Shipped <em>flagship builds</em> <span class=\"muted-span\">in Java, Next.js &amp; SQL.</span>",
  "stack": "Proof-backed <em>tech stack</em> <span class=\"muted-span\">from REST APIs to CI/CD.</span>",
  "credentials": "Verified <em>credentials</em> <span class=\"muted-span\">in CS, cloud &amp; open source.</span>",
  "contact": "Start a <em>conversation</em> <span class=\"muted-span\">&mdash; direct, zero friction.</span>"
};
export const DATA: Record<string, Item[]> = {
  "about": [
    {
      "id": "story",
      "index": "01",
      "railTitle": "The Story",
      "railSub": "Spring Boot · Next.js · PostgreSQL",
      "shortLabel": "STORY",
      "status": "PROFILE",
      "isLive": true,
      "period": "THANE, INDIA",
      "domain": "OPEN TO SDE-1",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "Java Full-Stack Developer",
      "subtitle": "<strong>Spring Boot &middot; Next.js &middot; PostgreSQL</strong> &middot; Merged PR in mui/mui-x &middot; AWS Certified &middot; Open to SDE-1",
      "telemetry": [
        {
          "k": "BUILDS",
          "v": "4 FLAGSHIP + 3 LABS"
        },
        {
          "k": "DEGREE",
          "v": "BE CS · 8.55"
        },
        {
          "k": "OPEN SOURCE",
          "v": "1 MERGED · 6 PRs"
        }
      ],
      "summary": "Java Full-Stack Developer building Spring Boot REST APIs, Next.js UIs, and PostgreSQL schemas—with Python/SQL ops automation at Go Fashion and applied Gemini/MCP bonus skills.",
      "bullets": [
        "Shipped 4 flagship builds (live Vercel deploy + 10 Vitest suites on CodeOrbit) backed by 10–16 API routes per app.",
        "Open Source Contributor with a merged PR in mui/mui-x (#24498) and 6 active PRs across excalidraw, radix-ui, TanStack & shadcn/ui.",
        "BE Computer Science (8.55 CGPA), AWS Certified Cloud Practitioner, and QA-trained — Immediate / 15-day notice for SDE-1."
      ],
      "quickJumps": [
        {
          "label": "Explore 4 Flagship Builds →",
          "mode": "projects",
          "accent": true
        },
        {
          "label": "Merged PR: mui/mui-x ↗",
          "href": "https://github.com/mui/mui-x/pull/24498"
        },
        {
          "label": "Read 1-Page Brief ↗",
          "action": "sheet"
        }
      ],
      "traceLabel": "Positioning Note",
      "traceText": "Focused on 3 SDE-1 pillars: Java/Spring Boot APIs, Next.js + TypeScript UIs, and schema-validated AI/SQL automation.",
      "stack": [
        "Java",
        "Spring Boot",
        "Next.js",
        "TypeScript",
        "PostgreSQL"
      ]
    },
    {
      "id": "capabilities",
      "index": "02",
      "railTitle": "What I Deliver",
      "railSub": "Day-1 Engineering Value",
      "shortLabel": "DELIVER",
      "status": "CAPABILITIES",
      "period": "DAY-1 READY",
      "domain": "CORE VALUE",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "What I Build on Day One",
      "subtitle": "Execution across <strong>Backend, UI, AI &amp; Automation</strong>",
      "ledger": [
        {
          "k": "BACKEND & APIS",
          "v": "Spring Boot REST APIs, JWT auth, JPA & PostgreSQL/MySQL"
        },
        {
          "k": "FULL-STACK UI",
          "v": "Next.js, React, TypeScript & Prisma with GitHub Actions CI"
        },
        {
          "k": "AI & AGENTS",
          "v": "Gemini/OpenAI features, validated NL-to-SQL & MCP agents"
        },
        {
          "k": "OPS AUTOMATION",
          "v": "Python, SQL, Power BI, SAP, VBA & Apps Script pipelines"
        }
      ],
      "traceLabel": "Full Proof Matrix",
      "traceText": "Press key 4 (04 · STACK) to inspect every core skill mapped directly to its production repo or role.",
      "stack": [
        "Spring Boot",
        "Next.js",
        "PostgreSQL",
        "Gemini / MCP",
        "Python"
      ]
    },
    {
      "id": "principles",
      "index": "03",
      "railTitle": "How I Build",
      "railSub": "QA-First & Clean Code",
      "shortLabel": "CRAFT",
      "status": "MINDSET",
      "period": "ETHOS",
      "domain": "RELIABILITY",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "Pragmatic, Test-Aware Systems",
      "subtitle": "Shaped by <strong>QA testing, teaching CS &amp; live ops</strong>",
      "summary": "Production code should stay legible months later, guard against edge cases early, and eliminate manual toil.",
      "bullets": [
        "QA-first habit: boundary inputs, auth guards, and regression flows verified before shipping.",
        "Schema-first flow: normalized SQL models, typed API contracts, and CI checks per PR."
      ],
      "traceLabel": "Delivery Habit",
      "traceText": "Relational schema -> stateless REST contract -> automated CI validation -> responsive UI.",
      "stack": [
        "Clean Code",
        "Regression QA",
        "CI Pipelines",
        "Automation"
      ]
    },
    {
      "id": "now-contact",
      "index": "04",
      "railTitle": "Now & Direct",
      "railSub": "Open for SDE Roles",
      "shortLabel": "DIRECT",
      "status": "AVAILABLE",
      "isLive": true,
      "period": "IMMEDIATE / 15-DAY NOTICE",
      "domain": "CHANNELS",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "Direct Channels & Availability",
      "subtitle": "<strong>Thane, India</strong> &middot; On-Site, Hybrid &amp; Remote",
      "isContactLedger": true,
      "traceLabel": "Response Time",
      "traceText": "Usually replies within a few hours via email, WhatsApp, or the 06 · CONTACT tab.",
      "stack": [
        "Full-Time SDE",
        "Java Full-Stack",
        "Next.js + AI",
        "Remote / Hybrid"
      ]
    }
  ],
  "experience": [
    {
      "id": "go-fashion",
      "index": "01",
      "railTitle": "Go Fashion (India) Ltd",
      "railSub": "Online Operations · Sep 2025–Now",
      "shortLabel": "2025–NOW",
      "status": "ACTIVE NODE",
      "isLive": true,
      "period": "SEP 2025 — PRESENT",
      "domain": "DATA OPS",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "Online Operations Associate · Go Fashion · Sep 2025 – Present",
      "subtitle": "<strong>Go Fashion (India) Limited</strong> &middot; Sep 2025 – Present &middot; Kalyan, MH",
      "summary": "Automating e-commerce data reconciliation and BI reporting workflows across Python, SQL, Power BI, and SAP.",
      "bullets": [
        "Automated operational dataset checks and reporting flows using Python, SQL, VBA, and Google Apps Script.",
        "Reconcile live e-commerce metrics across Power BI, Excel, Google Sheets, and SAP with internal ops teams."
      ],
      "traceLabel": "Engineering Bridge",
      "traceText": "Applies software engineering rigor to live retail data pipelines while actively shipping Spring Boot and Next.js applications.",
      "stack": [
        "Python",
        "SQL",
        "Power BI",
        "SAP",
        "VBA / Apps Script"
      ]
    },
    {
      "id": "aar-school",
      "index": "02",
      "railTitle": "AAR English School",
      "railSub": "IT Faculty · Jun 2024–Aug 2025",
      "shortLabel": "2024–25",
      "status": "COMPLETED",
      "period": "JUN 2024 — AUG 2025",
      "domain": "MENTORSHIP",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "IT Faculty · AAR English School · Jun 2024 – Aug 2025",
      "subtitle": "<strong>AAR English School</strong> &middot; Jun 2024 – Aug 2025 &middot; Maharashtra",
      "summary": "Taught Java, Python, JS & MySQL over 14 months while maintaining lab IT infrastructure and GitHub mentorship.",
      "bullets": [
        "Led coding labs in Core Java, Python, JavaScript & MySQL while mentoring student GitHub project deployments.",
        "Managed school lab networking, systems hardware, and scheduled environment backups."
      ],
      "traceLabel": "Engineering Bridge",
      "traceText": "Teaching Core Java, SQL, and web development daily sharpened root-cause debugging and crisp technical communication.",
      "stack": [
        "Java",
        "Python",
        "JavaScript",
        "MySQL",
        "GitHub"
      ]
    },
    {
      "id": "ramraj-qa",
      "index": "03",
      "railTitle": "Ramraj Technology",
      "railSub": "QA Testing Intern · Jul–Aug 2023",
      "shortLabel": "2023 · QA",
      "status": "COMPLETED",
      "period": "JUL 2023 — AUG 2023",
      "domain": "QA TESTING",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "Manual QA Testing Intern · Ramraj Technology · Jul – Aug 2023",
      "subtitle": "<strong>Ramraj Technology Solutions</strong> &middot; Jul 2023 – Aug 2023 &middot; India",
      "summary": "Executed functional, regression, and integration test suites in tight feedback loops with engineering teams.",
      "bullets": [
        "Authored and ran structured regression & integration test cases catching edge-case bugs before release.",
        "Filed reproducible defect reports and verified fixes directly with dev teams."
      ],
      "traceLabel": "Engineering Bridge",
      "traceText": "Built a defensive engineering mindset—catching edge cases, contract mismatches, and state bugs before code ships.",
      "stack": [
        "Test Design",
        "Regression QA",
        "Integration Testing",
        "Defect Triage"
      ]
    },
    {
      "id": "smartinternz",
      "index": "04",
      "railTitle": "SmartInternz",
      "railSub": "Salesforce Intern · Jan–Mar 2023",
      "shortLabel": "2023 · CRM",
      "status": "COMPLETED",
      "period": "JAN 2023 — MAR 2023",
      "domain": "CLOUD CRM",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "Salesforce Developer Intern · SmartInternz · Jan – Mar 2023",
      "subtitle": "<strong>SmartInternz</strong> &middot; Jan 2023 – Mar 2023 &middot; Remote",
      "summary": "Built an automated vehicle & property management application on Salesforce.",
      "bullets": [
        "Developed vehicle and property management modules backed by custom relational data models.",
        "Automated multi-step CRM business workflows in a cross-functional virtual delivery team."
      ],
      "traceLabel": "Engineering Bridge",
      "traceText": "Early hands-on exposure to enterprise entity modeling, workflow orchestration, and team delivery standards.",
      "stack": [
        "Salesforce",
        "Workflow Automation",
        "Data Modeling",
        "Cloud CRM"
      ]
    }
  ],
  "projectsFlagship": [
    {
      "id": "job-hunter",
      "index": "01",
      "railTitle": "JOB-HUNTER",
      "railSub": "Spring Boot + Next.js + AI",
      "shortLabel": "JOB-HUNTER",
      "status": "FLAGSHIP",
      "isLive": true,
      "period": "FULL-STACK · AI",
      "domain": "CAREER APP",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "JOB-HUNTER",
      "subtitle": "<strong>AI Job Search &amp; Resume Platform</strong> &middot; Spring Boot + Next.js",
      "telemetry": [
        {
          "k": "ENDPOINTS",
          "v": "10 ROUTES / 5 JPA"
        },
        {
          "k": "AUTH",
          "v": "STATELESS JWT"
        },
        {
          "k": "PIPELINE",
          "v": "GH ACTIONS CI"
        }
      ],
      "summary": "Full-stack career platform coupling 5 Spring Boot controllers + 5 Next.js API routes across 5 JPA PostgreSQL entities with schema-safe Gemini analysis.",
      "bullets": [
        "Tracks jobs, resumes, and ATS analysis across 10 JWT-secured REST/API endpoints with Spring Data JPA & PostgreSQL.",
        "Decision: Enforced strict JSON output schemas for Gemini resume/interview flows and CORS allowlists in CI so LLM edge cases never break UI."
      ],
      "traceLabel": "Engineering Trade-Offs",
      "traceText": "Decoupled Next.js UI from Spring Boot via stateless JWT auth and strict CORS allowlists; enforced structured Gemini JSON schemas so malformed LLM outputs never break resume or interview views.",
      "stack": [
        "Next.js",
        "TypeScript",
        "Spring Boot",
        "PostgreSQL",
        "Gemini"
      ],
      "previewCaption": "Stateless JWT Auth · Spring Data JPA + PostgreSQL · Structured Gemini Pipelines",
      "archFlow": [
        {
          "title": "Next.js UI",
          "sub": "App Router · TS"
        },
        {
          "title": "Spring Boot",
          "sub": "REST · JWT · JPA"
        },
        {
          "title": "PostgreSQL",
          "sub": "Users & Resumes"
        },
        {
          "title": "Gemini AI",
          "sub": "Schema-Safe JSON"
        }
      ]
    },
    {
      "id": "typeforge",
      "index": "02",
      "railTitle": "TypeForge",
      "railSub": "25+ Modules & 10 Games",
      "shortLabel": "TYPEFORGE",
      "status": "FLAGSHIP",
      "period": "FULL-STACK · CI",
      "domain": "PLATFORM",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "TypeForge",
      "subtitle": "<strong>Typing Mastery &amp; Arcade Platform</strong> &middot; Next.js + Prisma",
      "telemetry": [
        {
          "k": "SCALE",
          "v": "16 APIS · 1,500+ TEXTS"
        },
        {
          "k": "LATENCY",
          "v": "0MS KEY DIFF"
        },
        {
          "k": "CI",
          "v": "PR VALIDATION"
        }
      ],
      "summary": "Typing platform spanning 25+ modules, 10 arcade games, 1,500+ practice texts, and 16 Next.js API routes backed by Prisma & PostgreSQL.",
      "bullets": [
        "Batched Prisma/PostgreSQL telemetry writes at session completion to cut DB round-trips and keep keystroke diffing lag-free.",
        "Decision: Kept live keystroke comparison in client memory instead of streaming writes per keystroke, guarded by automated GitHub Actions PR CI."
      ],
      "traceLabel": "Engineering Trade-Offs",
      "traceText": "Kept per-keystroke diffing purely in client memory for zero input lag, batching Prisma/PostgreSQL telemetry writes on session end—guarded by GitHub Actions typecheck and build gates.",
      "stack": [
        "Next.js",
        "React",
        "TypeScript",
        "Prisma",
        "PostgreSQL"
      ],
      "previewCaption": "Client-Memory Keystroke Engine · Batched Prisma Analytics · Automated CI",
      "archFlow": [
        {
          "title": "React Engine",
          "sub": "0ms Input Loop"
        },
        {
          "title": "25+ Modules",
          "sub": "10 Arcade Modes"
        },
        {
          "title": "Prisma + PG",
          "sub": "Batched WPM DB"
        },
        {
          "title": "GH Actions",
          "sub": "PR CI Validation"
        }
      ]
    },
    {
      "id": "codetrace",
      "index": "03",
      "railTitle": "CodeTrace",
      "railSub": "Execution Timeline Visualizer",
      "shortLabel": "CODETRACE",
      "status": "FLAGSHIP",
      "period": "DEVTOOLS · AI",
      "domain": "VISUALIZER",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "CodeTrace",
      "subtitle": "<strong>Interactive Code &amp; Memory Visualizer</strong> &middot; Next.js + Gemini",
      "telemetry": [
        {
          "k": "APIS / TESTS",
          "v": "11 ROUTES · 2 SUITES"
        },
        {
          "k": "REPLAY",
          "v": "O(1) SNAPSHOTS"
        },
        {
          "k": "GUARD",
          "v": "LOOP STEP CAP"
        }
      ],
      "summary": "Interactive code execution visualizer across 11 TS/Java/C++ execution & trace routes with 2 Python test suites and immutable O(1) scrubbing.",
      "bullets": [
        "Captures immutable call-stack and heap frames across JS/Java/C++ traces paired with Gemini step-by-step explanations.",
        "Decision: Enforced explicit loop step-budget caps and pre-captured snapshots so timeline scrubbing stays O(1) and never hangs the browser thread."
      ],
      "traceLabel": "Engineering Trade-Offs",
      "traceText": "Pre-captures immutable frame snapshots with explicit step-budget / infinite-loop guards so forward and backward timeline scrubbing runs in O(1) without freezing the browser UI thread.",
      "stack": [
        "Next.js",
        "TypeScript",
        "Prisma",
        "Gemini API"
      ],
      "previewCaption": "Immutable Frame Snapshots · Step-Budget Loop Guard · Step AI Explainer",
      "archFlow": [
        {
          "title": "Code Input",
          "sub": "DSA & DB Lib"
        },
        {
          "title": "Trace Engine",
          "sub": "Loop Guard · Heap"
        },
        {
          "title": "Scrub Bar",
          "sub": "O(1) Replay"
        },
        {
          "title": "Gemini AI",
          "sub": "Step Explainer"
        }
      ]
    },
    {
      "id": "codeorbit",
      "index": "04",
      "railTitle": "CodeOrbit",
      "railSub": "Live on Vercel · Dev Playground",
      "shortLabel": "CODEORBIT",
      "status": "LIVE · FLAGSHIP",
      "isLive": true,
      "period": "EDTECH · CI",
      "domain": "PLAYGROUND",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "CodeOrbit",
      "subtitle": "<strong>Deployed Coding &amp; DSA Playground</strong> &middot; Next.js + Clerk",
      "telemetry": [
        {
          "k": "DEPLOY / CI",
          "v": "LIVE · 2 WORKFLOWS"
        },
        {
          "k": "TESTS",
          "v": "10 VITEST SUITES"
        },
        {
          "k": "APIS",
          "v": "10 ROUTES · CLERK"
        }
      ],
      "summary": "Live Vercel playground (codeorbit-xi.vercel.app) with 10 Next.js API routes, 10 Vitest test suites, Clerk auth, Prisma sync, and 2 CI workflows.",
      "bullets": [
        "Verified route handlers and playground execution logic across 10 Vitest unit/route test suites and automated CI/release checks.",
        "Decision: Used Clerk edge middleware + idempotent Prisma upserts so rapid challenge submissions never cause race duplicates."
      ],
      "traceLabel": "Engineering Trade-Offs",
      "traceText": "Isolated auth at the edge via Clerk middleware and used idempotent Prisma upsert writes for progress sync so rapid track completions never create duplicate state or race conditions.",
      "stack": [
        "Next.js",
        "TypeScript",
        "Prisma",
        "Clerk",
        "CI"
      ],
      "previewCaption": "Edge Clerk Middleware · Idempotent Prisma Sync · Sandboxed Playground",
      "archFlow": [
        {
          "title": "Clerk Auth",
          "sub": "Edge Middleware"
        },
        {
          "title": "Playground",
          "sub": "Sandboxed Run"
        },
        {
          "title": "Prisma DB",
          "sub": "Idempotent Sync"
        },
        {
          "title": "AI Tutor",
          "sub": "Hints & CI"
        }
      ]
    }
  ],
  "projectsLabs": [
    {
      "id": "mcp-assistant",
      "index": "01",
      "railTitle": "MCP AI Assistant",
      "railSub": "Notion, Drive & SQL via MCP",
      "shortLabel": "MCP AI",
      "status": "AI LAB",
      "period": "AGENTS",
      "domain": "MCP PROTOCOL",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "MCP-Powered AI Assistant",
      "subtitle": "<strong>Unified Knowledge &amp; SQL Agent</strong> &middot; MCP + Spring Boot",
      "telemetry": [
        {
          "k": "PROTOCOL",
          "v": "MCP"
        },
        {
          "k": "SOURCES",
          "v": "NOTION · DRIVE · SQL"
        },
        {
          "k": "API",
          "v": "SPRING BOOT"
        }
      ],
      "summary": "Connects Notion, Google Drive, and SQL databases through Model Context Protocol.",
      "bullets": [
        "React.js UI backed by Spring Boot orchestrating structured MCP tool calls."
      ],
      "traceLabel": "Engineering Trade-Offs",
      "traceText": "Isolated LLM tool execution behind typed MCP schemas and enforced parameterized, read-only SQL boundaries inside Spring Boot to prevent prompt-injected write queries.",
      "stack": [
        "MCP",
        "React.js",
        "Spring Boot",
        "SQL"
      ],
      "previewCaption": "Typed MCP Tool Contracts · Read-Only SQL Guard · Multi-Source Context",
      "archFlow": [
        {
          "title": "React UI",
          "sub": "Prompt Chat"
        },
        {
          "title": "Spring Boot",
          "sub": "Read-Only Guard"
        },
        {
          "title": "MCP Server",
          "sub": "Tool Contracts"
        },
        {
          "title": "Data Layer",
          "sub": "Notion·Drive·SQL"
        }
      ]
    },
    {
      "id": "nocode-dashboard",
      "index": "02",
      "railTitle": "AI Dashboard Builder",
      "railSub": "Natural Language to SQL",
      "shortLabel": "NL-TO-SQL",
      "status": "DATA AI",
      "period": "ANALYTICS",
      "domain": "LANGCHAIN",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "No-Code AI Dashboard Builder",
      "subtitle": "<strong>Plain-English to SQL Charts</strong> &middot; LangChain + Chart.js",
      "telemetry": [
        {
          "k": "NL2SQL",
          "v": "LANGCHAIN"
        },
        {
          "k": "CHARTS",
          "v": "CHART.JS"
        },
        {
          "k": "STACK",
          "v": "REACT · NODE"
        }
      ],
      "summary": "Converts plain-English questions to SQL via LangChain and renders interactive Chart.js visuals.",
      "bullets": [
        "Lets non-technical users explore live SQL metrics without writing queries."
      ],
      "traceLabel": "SQL Safety",
      "traceText": "Injected live table schemas into the LangChain prompt and restricted execution strictly to validated read-only SELECT statements before mapping result sets to Chart.js.",
      "stack": [
        "React.js",
        "Node.js",
        "LangChain",
        "Chart.js"
      ],
      "previewCaption": "Schema-Aware Prompt -> Read-Only SELECT Guard -> Live Chart.js",
      "archFlow": [
        {
          "title": "English Q",
          "sub": "React Prompt"
        },
        {
          "title": "LangChain",
          "sub": "Schema NL2SQL"
        },
        {
          "title": "SQL Guard",
          "sub": "SELECT-Only"
        },
        {
          "title": "Chart.js",
          "sub": "Dynamic Charts"
        }
      ]
    },
    {
      "id": "ai-workflow",
      "index": "03",
      "railTitle": "AI Workflow Platform",
      "railSub": "n8n + OpenAI + Slack",
      "shortLabel": "N8N FLOW",
      "status": "AUTOMATION",
      "period": "PIPELINES",
      "domain": "WORKFLOWS",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "AI Workflow Automation",
      "subtitle": "<strong>Content &amp; Task Orchestrator</strong> &middot; n8n + OpenAI",
      "telemetry": [
        {
          "k": "ENGINE",
          "v": "N8N"
        },
        {
          "k": "AI",
          "v": "OPENAI API"
        },
        {
          "k": "SYNC",
          "v": "NOTION · SLACK"
        }
      ],
      "summary": "n8n workflow generating OpenAI content and dispatching tasks straight to Notion and Slack.",
      "bullets": [
        "Automates repetitive content drafting and team updates via webhook triggers."
      ],
      "traceLabel": "Earlier Work & Trade-Offs",
      "traceText": "Enforced strict JSON schema checks between OpenAI and Notion/Slack webhooks. Earlier Java foundations (collapsed): Payroll Management (Java/JDBC/MySQL) · SMTP Email Web App (JSP/Servlets).",
      "stack": [
        "n8n",
        "OpenAI API",
        "Notion",
        "Slack"
      ],
      "previewCaption": "Webhook Trigger -> Strict JSON OpenAI -> Notion & Slack Sync",
      "archFlow": [
        {
          "title": "Trigger",
          "sub": "Webhook / Cron"
        },
        {
          "title": "n8n Flow",
          "sub": "Validated Nodes"
        },
        {
          "title": "OpenAI API",
          "sub": "Strict JSON"
        },
        {
          "title": "Dispatch",
          "sub": "Notion + Slack"
        }
      ]
    }
  ],
  "stack": [
    {
      "id": "stack-backend",
      "index": "01",
      "railTitle": "Java & Backend",
      "railSub": "Spring Boot, REST & SQL",
      "shortLabel": "BACKEND",
      "status": "CORE",
      "isLive": true,
      "period": "SERVER & DATA",
      "domain": "JAVA",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "Java, Spring Boot & SQL",
      "subtitle": "Every skill mapped to <strong>real repos &amp; production work</strong>",
      "proofRows": [
        {
          "skill": "Java & Spring Boot",
          "detail": "REST APIs, Spring Data JPA, JWT & Maven",
          "proof": "JOB-HUNTER"
        },
        {
          "skill": "PostgreSQL & MySQL",
          "detail": "Schema design, JDBC, Prisma & SQL queries",
          "proof": "4 FLAGSHIP"
        },
        {
          "skill": "Node.js & Express",
          "detail": "API gateways & LangChain orchestration",
          "proof": "AI DASHBOARD"
        },
        {
          "skill": "DSA & OOP",
          "detail": "Clean abstractions & algorithmic problem solving",
          "proof": "CODETRACE"
        }
      ],
      "traceLabel": "Backend Habit",
      "traceText": "Schema-first REST APIs with explicit validation and clean error contracts—backed by real repositories.",
      "stack": [
        "Java",
        "Spring Boot",
        "PostgreSQL",
        "MySQL",
        "REST / JWT"
      ]
    },
    {
      "id": "stack-frontend",
      "index": "02",
      "railTitle": "Frontend & UI",
      "railSub": "Next.js, React & TypeScript",
      "shortLabel": "FRONTEND",
      "status": "UI CRAFT",
      "period": "CLIENT",
      "domain": "WEB",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "Next.js, React & TypeScript",
      "subtitle": "Fast, responsive interfaces with <strong>zero-jank motion</strong>",
      "proofRows": [
        {
          "skill": "Next.js & React",
          "detail": "App Router, playgrounds & auth flows",
          "proof": "4 FLAGSHIP"
        },
        {
          "skill": "TypeScript & JS",
          "detail": "Strict types & low-latency UI engines",
          "proof": "TYPEFORGE"
        },
        {
          "skill": "CSS & Motion",
          "detail": "Tailwind, accessible CSS & GSAP",
          "proof": "PORTFOLIO"
        },
        {
          "skill": "Auth & Sync",
          "detail": "Clerk auth, Redux & Prisma progress sync",
          "proof": "CODEORBIT"
        }
      ],
      "traceLabel": "UI Standard",
      "traceText": "Instant load speed, keyboard accessibility, and smooth mobile interaction without framework bloat.",
      "stack": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "GSAP"
      ]
    },
    {
      "id": "stack-ai-ops",
      "index": "03",
      "railTitle": "AI, MCP & Ops",
      "railSub": "Gemini, LangChain & Python",
      "shortLabel": "AI & OPS",
      "status": "LEVERAGE",
      "period": "AUTOMATION",
      "domain": "AI + DATA",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "Applied AI & Data Automation",
      "subtitle": "Connecting LLMs &amp; scripts to <strong>real databases &amp; ops</strong>",
      "proofRows": [
        {
          "skill": "Gemini & OpenAI",
          "detail": "Resume analysis, mock interviews & drafting",
          "proof": "JOB-HUNTER"
        },
        {
          "skill": "MCP & LangChain",
          "detail": "Notion/Drive/SQL agents & NL-to-SQL",
          "proof": "MCP AI LAB"
        },
        {
          "skill": "Python & BI Ops",
          "detail": "E-commerce datasets, Power BI & SAP",
          "proof": "GO FASHION"
        },
        {
          "skill": "Workflows",
          "detail": "n8n pipelines, VBA & Apps Script",
          "proof": "LIVE OPS"
        }
      ],
      "traceLabel": "Automation Rule",
      "traceText": "Automates repeatable human toil using schema-validated SQL and deterministic workflow guards.",
      "stack": [
        "Gemini API",
        "LangChain",
        "MCP",
        "Python",
        "n8n / Power BI"
      ]
    },
    {
      "id": "stack-cloud-qa",
      "index": "04",
      "railTitle": "Cloud, QA & CI",
      "railSub": "AWS CCP, Actions & Testing",
      "shortLabel": "CLOUD & QA",
      "status": "QUALITY",
      "period": "DEPLOY",
      "domain": "DEVOPS",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "AWS Cloud, CI/CD & QA",
      "subtitle": "Verified releases backed by <strong>AWS CCP &amp; QA discipline</strong>",
      "proofRows": [
        {
          "skill": "AWS Cloud",
          "detail": "Cloud Practitioner fundamentals & deployment",
          "proof": "AWS CCP"
        },
        {
          "skill": "GitHub Actions",
          "detail": "Automated build & lint checks per PR",
          "proof": "TYPEFORGE"
        },
        {
          "skill": "Software QA",
          "detail": "Test design, regression & defect triage",
          "proof": "RAMRAJ QA"
        },
        {
          "skill": "Tooling",
          "detail": "Git, Docker, IntelliJ IDEA & VS Code",
          "proof": "DAILY STACK"
        }
      ],
      "traceLabel": "Release Standard",
      "traceText": "Pairs automated GitHub Actions CI with structured regression checks before pushing releases.",
      "stack": [
        "AWS CCP",
        "GitHub Actions",
        "Regression QA",
        "Git",
        "Docker"
      ]
    }
  ],
  "credentials": [
    {
      "id": "cred-degree",
      "index": "01",
      "railTitle": "BE Computer Science",
      "railSub": "TITS Bhopal · 8.55 CGPA",
      "shortLabel": "DEGREE",
      "status": "GRADUATED",
      "period": "06/2020 — 06/2024",
      "domain": "EDUCATION",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "BE in Computer Science",
      "subtitle": "<strong>Technocrats Institute of Technology &amp; Science (TITS), Bhopal</strong> &middot; First-Class Honors",
      "telemetry": [
        {
          "k": "CGPA",
          "v": "8.55 / 10"
        },
        {
          "k": "CLASS",
          "v": "2024"
        },
        {
          "k": "MAJOR",
          "v": "CS"
        }
      ],
      "summary": "4-year BE in Computer Science focused on DSA, OOP, DBMS, and full-stack software engineering.",
      "bullets": [
        "Completed two industry internships (Salesforce & Manual QA) before graduation."
      ],
      "traceLabel": "Academic Note",
      "traceText": "8.55 CGPA reinforced by teaching core CS and shipping 4 flagship full-stack apps + 3 AI labs.",
      "stack": [
        "BE CS",
        "8.55 CGPA",
        "DSA & OOP",
        "DBMS"
      ]
    },
    {
      "id": "cred-aws",
      "index": "02",
      "railTitle": "AWS Cloud Practitioner",
      "railSub": "Amazon Web Services · 2022",
      "shortLabel": "AWS CCP",
      "status": "CERTIFIED",
      "isLive": true,
      "period": "ISSUED 07/2022",
      "domain": "CLOUD",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "AWS Certified Cloud Practitioner",
      "subtitle": "<strong>Amazon Web Services</strong> &middot; Verified Cloud Credential",
      "telemetry": [
        {
          "k": "ISSUER",
          "v": "AWS"
        },
        {
          "k": "DATE",
          "v": "07/2022"
        },
        {
          "k": "STATUS",
          "v": "VERIFIED"
        }
      ],
      "summary": "Validated foundation in AWS architecture, IAM security, compute/storage, and cloud deployment.",
      "credActions": [
        {
          "label": "Verify Credly Badge ↗",
          "configKey": "awsCredlyUrl",
          "primary": true
        }
      ],
      "traceLabel": "Scope Covered",
      "traceText": "Covers AWS IAM least-privilege security, EC2/S3/RDS core cloud architecture, high-availability concepts, and the shared responsibility model.",
      "stack": [
        "AWS CCP",
        "Cloud Architecture",
        "IAM Security",
        "Deployment"
      ]
    },
    {
      "id": "cred-opensource",
      "index": "03",
      "railTitle": "Open Source",
      "railSub": "mui-x, excalidraw & TanStack",
      "shortLabel": "OSS PRs",
      "status": "CONTRIBUTOR",
      "isLive": true,
      "period": "ACTIVE OSS",
      "domain": "OPEN SOURCE",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "Open Source Contributions",
      "subtitle": "Merged &amp; active PRs across <strong>React &amp; TypeScript ecosystems</strong>",
      "telemetry": [
        {
          "k": "MERGED",
          "v": "01 (MUI-X)"
        },
        {
          "k": "ACTIVE PRs",
          "v": "06 OPEN"
        },
        {
          "k": "HANDLE",
          "v": "@SATYA522"
        }
      ],
      "summary": "Real-time tracked pull requests fixing TypeScript typings, UI primitives, state sync, and schema codegen in widely used OSS libraries.",
      "isOpenSourceLedger": true,
      "credActions": [
        {
          "label": "Merged PR: mui/mui-x#24498 ↗",
          "href": "https://github.com/mui/mui-x/pull/24498",
          "primary": true
        },
        {
          "label": "All GitHub PRs (@Satya522) ↗",
          "configKey": "githubUrl",
          "primary": false
        }
      ],
      "traceLabel": "OSS Verification",
      "traceText": "Synced directly from GitHub Search API (author:Satya522) with live PR status badges—click any row to inspect the diff on GitHub.",
      "stack": [
        "mui/mui-x",
        "excalidraw",
        "radix-ui",
        "TanStack",
        "shadcn/ui"
      ]
    },
    {
      "id": "cred-training",
      "index": "04",
      "railTitle": "Java & QA Tracks",
      "railSub": "Full-Stack Java & QA Training",
      "shortLabel": "TRACKS",
      "status": "SPECIALIZED",
      "period": "TRAINING",
      "domain": "CERTIFICATES",
      "accent": "#F59E0B",
      "accentSoft": "rgba(245, 158, 11, 0.16)",
      "title": "Java Full-Stack & QA Training",
      "subtitle": "Enterprise backend training paired with <strong>formal QA rigor</strong>",
      "ledger": [
        {
          "k": "JAVA TRACK",
          "v": "Full-Stack Java Development (Spring Boot, JPA & REST — In Progress)"
        },
        {
          "k": "QA & KATALON",
          "v": "Software Testing & QA · Katalon Web UI, API & GenAI Test Automation"
        },
        {
          "k": "SALESFORCE",
          "v": "SmartInternz Virtual Developer Internship (01/2023 — 03/2023)"
        }
      ],
      "traceLabel": "Combined Edge",
      "traceText": "QA discipline combined with Java full-stack specialization produces cleaner releases and fewer production regressions.",
      "stack": [
        "Full-Stack Java",
        "QA Training",
        "Spring Boot",
        "Salesforce"
      ]
    },
    {
      "id": "cred-proof",
      "index": "05",
      "railTitle": "Code & Resume Hub",
      "railSub": "GitHub, LeetCode & PDF",
      "shortLabel": "PROOF",
      "status": "PUBLIC",
      "period": "VERIFIABLE",
      "domain": "ARTIFACTS",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "Public Code, DSA & Resume",
      "subtitle": "Inspect live repos, open-source PRs, DSA &amp; <strong>Resume PDF</strong>",
      "summary": "Open-source contributor (mui-x, redocly-cli) with inspectable GitHub repositories, DSA profiles across LeetCode, HackerRank & GeeksforGeeks, and a downloadable PDF resume.",
      "credActions": [
        {
          "label": "GitHub (@Satya522) ↗",
          "configKey": "githubUrl",
          "primary": true
        },
        {
          "label": "LeetCode ↗",
          "configKey": "leetcodeUrl",
          "primary": false
        },
        {
          "label": "HackerRank ↗",
          "configKey": "hackerrankUrl",
          "primary": false
        },
        {
          "label": "GeeksforGeeks ↗",
          "configKey": "gfgUrl",
          "primary": false
        },
        {
          "label": "Resume PDF ↓",
          "action": "dossier",
          "primary": false
        }
      ],
      "traceLabel": "Verification Standard",
      "traceText": "Flagship builds feature structured READMEs, typed schemas, and CI pipelines so engineering teams can audit code quality in minutes.",
      "stack": [
        "GitHub",
        "LeetCode DSA",
        "LinkedIn",
        "Resume PDF"
      ]
    }
  ],
  "contact": [
    {
      "id": "hire-fulltime",
      "index": "01",
      "railTitle": "Hire Full-Time",
      "railSub": "SDE / Java Full-Stack",
      "shortLabel": "FULL-TIME",
      "status": "OPEN TO ROLES",
      "isLive": true,
      "period": "HYBRID · REMOTE",
      "domain": "HIRING",
      "accent": "#10B981",
      "accentSoft": "rgba(16, 185, 129, 0.16)",
      "title": "Start a Hiring Conversation",
      "subtitle": "Java, Spring Boot, Next.js &middot; <strong>DEV.SK7312@GMAIL.COM</strong>",
      "isContactForm": true,
      "subjectPrefix": "[Full-Time Role Inquiry]",
      "prompts": [
        "Java Full-Stack interview",
        "Spring Boot + React role",
        "Resume & availability"
      ],
      "placeholder": "Share role, stack, location/remote setup & timeline...",
      "traceLabel": "Hiring Process",
      "traceText": "Open to technical screening, live DSA/system-design rounds, and take-home engineering assessments.",
      "stack": [
        "Java Full-Stack",
        "Spring Boot",
        "Next.js",
        "SDE-1"
      ]
    },
    {
      "id": "project-build",
      "index": "02",
      "railTitle": "Project & AI Build",
      "railSub": "MVPs & Ops Automation",
      "shortLabel": "BUILD",
      "status": "COLLABORATE",
      "period": "FAST SHIPPING",
      "domain": "PROJECTS",
      "accent": "#38BDF8",
      "accentSoft": "rgba(56, 189, 248, 0.16)",
      "title": "Scope a Product or AI Flow",
      "subtitle": "Web MVPs, Python/SQL Ops &amp; AI &middot; <strong>DEV.SK7312@GMAIL.COM</strong>",
      "isContactForm": true,
      "subjectPrefix": "[Project / AI Build]",
      "prompts": [
        "Next.js + Spring Boot MVP",
        "Automate Excel/SQL ops",
        "Gemini / n8n integration"
      ],
      "placeholder": "What are we building, target timeline, and key goals...",
      "traceLabel": "Engagement Style",
      "traceText": "Milestone-based delivery with clean GitHub commits, live preview URLs, and documented handoffs.",
      "stack": [
        "Full-Stack MVP",
        "AI Agents",
        "Python / SQL Ops",
        "n8n"
      ]
    },
    {
      "id": "direct-ping",
      "index": "03",
      "railTitle": "Direct Ping",
      "railSub": "Quick Hello & Tech Chat",
      "shortLabel": "PING",
      "status": "DIRECT",
      "period": "FAST REPLY",
      "domain": "NETWORK",
      "accent": "#A855F7",
      "accentSoft": "rgba(168, 85, 247, 0.16)",
      "title": "Send a Direct Note",
      "subtitle": "Engineering chats or quick hello &middot; <strong>DEV.SK7312@GMAIL.COM</strong>",
      "isContactForm": true,
      "subjectPrefix": "[Direct Note]",
      "prompts": [
        "Portfolio feedback",
        "Java & AI chat",
        "Quick hello!"
      ],
      "placeholder": "Write your message here...",
      "traceLabel": "Other Channels",
      "traceText": "Reach out anytime on WhatsApp or LinkedIn for an immediate conversation.",
      "stack": [
        "Email",
        "WhatsApp",
        "LinkedIn",
        "GitHub"
      ]
    }
  ]
};
