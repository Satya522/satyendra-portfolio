<div align="center">

<br />

### SATYENDRA KUMAR — PORTFOLIO

**A single-viewport architectural portfolio engineered for fast technical evaluation.**

[`sk7312.vercel.app`](https://sk7312.vercel.app) &nbsp;·&nbsp; [`Resume PDF`](https://sk7312.vercel.app/Satyendra_Kumar_Resume.pdf) &nbsp;·&nbsp; [`1-Page Brief`](https://sk7312.vercel.app/#brief) &nbsp;·&nbsp; [`dev.sk7312@gmail.com`](mailto:dev.sk7312@gmail.com)

<br />

<img src="./public/og-preview.png" alt="Satyendra Kumar — Portfolio Preview" width="100%" />

</div>

<br />

Most developer portfolios split content across long marketing pages and generic card grids. This application treats the browser like a **precision instrument**: six structured modes arranged in a single non-scrolling desktop viewport, navigable by pointer, keyboard shortcuts, timeline scrubbing, or command palette.

---

### Architecture & Experience

| Module | Implementation |
| :--- | :--- |
| **Stage Navigation** | Six modes (`01 About` → `06 Contact`) with a sticky index rail, touch-swipe gestures, deep-link URL hashes (`#about`–`#contact`, `#brief`), and an interactive timeline scrubber. |
| **Atmosphere Engine** | Four distinct seasonal palettes (`Classic`, `Monsoon`, `Summer`, `Winter`) combining real-time HTML5 `<canvas>` particle physics, intensity controls, and per-theme CSS `clip-path` transitions (`prefers-reduced-motion` aware). |
| **Live GitHub Sync** | Server-side `/api/github` route fetching public repositories and open-source PR status with ISR caching and zero client token exposure. |
| **Recruiter Dossier & JD Matcher** | Instant 1-page printable brief (`@media print` dark-on-white stylesheet), Markdown / JSON / `.vcf` contact exports, and a client-side JD keyword matcher (`TailorModal`). |
| **Zero-Friction Contact** | `/api/contact` inspects runtime provider availability (`WEB3FORMS_ACCESS_KEY` / `RESEND_API_KEY`); when unconfigured, form submission opens a pre-filled Gmail compose window synchronously alongside a `mailto:` option. |

---

### Keyboard Controls

| Key | Action |
| :--- | :--- |
| `1` – `6` | Jump directly to section `01` through `06` |
| `←` / `→` | Step through active rail items |
| `⌘K` / `Ctrl+K` | Open command palette |
| `B` | Open 1-page printable recruiter brief |

---

### Route & File Map

```text
app/
├── page.tsx                 # Server entry with static metadata, JSON-LD & initial GitHub data
├── layout.tsx               # Self-hosted fonts (Space Grotesk, Instrument Serif, JetBrains Mono) + Analytics
├── icon.tsx                 # Dynamic 64×64 SVG/PNG edge icon generator
├── robots.ts & sitemap.ts   # Search & LLM indexing endpoints (+ public/llms.txt)
├── globals.css & legacy.css # Fluid single-viewport layout & contrast tokens
└── api/
    ├── github/route.ts      # Cached GitHub repository & open-source PR aggregation
    └── contact/route.ts     # Provider availability check + transactional mail dispatch
components/
├── Portfolio.tsx            # Interactive stage shell, command palette, theme HUD & contact form
└── TailorModal.tsx          # Client-side Job Description skill-overlap analyzer
data/portfolio.ts            # Structured experience, flagship builds, labs, and proof matrix
lib/
├── seasons.ts               # Seasonal color tokens & particle configurations
├── brief.ts                 # Markdown, JSON Resume & vCard serializers
└── github.ts                # GitHub REST client and normalization helpers
```

---

### Local Development

```bash
git clone https://github.com/Satya522/satyendra-portfolio.git
cd satyendra-portfolio
npm install
npm run dev
```

Visit `http://localhost:3000`.

<details>
<summary>Optional Environment Variables</summary>

| Variable | Purpose |
| :--- | :--- |
| `WEB3FORMS_ACCESS_KEY` | Enables server-side contact email delivery via Web3Forms |
| `RESEND_API_KEY` | Alternative server-side email delivery via Resend |

When neither variable is set, the contact form cleanly falls back to a pre-filled Gmail compose URL and `mailto:` link.

</details>

---

<div align="center">

<sub>Built with Next.js 15 · React 19 · TypeScript · Motion · Radix UI · cmdk &nbsp;·&nbsp; Deployed on Vercel</sub>

</div>
