# Red Stone Dev Studio — Complete Repo & Studio Reference

> **Purpose of this file.** A single source-of-truth reference for the whole `rs_studio` project — every service, every page section, all copy, the design system, the architecture, and the deployment setup. Use it as the brief when rebuilding the app with new skills, a new front-end stack, or new features. Everything a rebuild needs to preserve (or deliberately change) is captured here so you never have to reverse-engineer the current code again.
>
> _Last synced against branch `claude/company-page-docs-1weisk`, 2026-07-22._

---

## Table of Contents

1. [What This Company Is](#1-what-this-company-is)
2. [Two Codebases in One Repo (Important)](#2-two-codebases-in-one-repo-important)
3. [Repository Map](#3-repository-map)
4. [Tech Stack](#4-tech-stack)
5. [The Studio's Services (Full Explanation)](#5-the-studios-services-full-explanation)
6. [Target Industries & Use Cases](#6-target-industries--use-cases)
7. [The Landing Page — Section by Section](#7-the-landing-page--section-by-section)
8. [The Client Intake System](#8-the-client-intake-system)
9. [Backend / API](#9-backend--api)
10. [Design System](#10-design-system)
11. [Deployment & Infrastructure](#11-deployment--infrastructure)
12. [Business Facts & Contact](#12-business-facts--contact)
13. [Known Inconsistencies to Resolve on Rebuild](#13-known-inconsistencies-to-resolve-on-rebuild)
14. [Rebuild Checklist](#14-rebuild-checklist)

---

## 1. What This Company Is

**Red Stone Dev Studio** (also written "Red Stone Studio" / "RS Studio") is a one-person-led software studio.

- **Tagline:** _"We Turn Business Logic Into Intelligent Systems"_
- **What it sells:** AI automation, intelligent bots, and production-grade custom software for small businesses and enterprises.
- **Founder / Lead Architect:** Semion Rutshtein
- **Base:** Bat Yam (Tel Aviv area), Israel — serving clients worldwide
- **Positioning:** An "anti-consultancy." Free 30-min discovery call → **fixed-price** proposal → live working system in **weeks, not months**. Production quality from day one, not throwaway prototypes. Background in **banking / enterprise** systems (compliance, uptime, Kafka, private LLM) is the key differentiator.
- **Languages supported in delivered products:** Hebrew (RTL native), English, Russian, Ukrainian.

**Core promise pillars** (repeated across the site — keep these in any rebuild):
- Fixed prices, no hourly billing
- Live in weeks (2–4 weeks typical)
- Measurable ROI (avg 3× within 6 months, ~80% of manual work eliminated)
- 30-day hypercare included after launch
- You own all the code — no lock-in

---

## 2. Two Codebases in One Repo (Important)

⚠️ **This repo currently contains TWO separate implementations of the same website.** A rebuild should pick one path and delete the other to avoid confusion.

| # | Implementation | Location | How it deploys | Status |
|---|----------------|----------|----------------|--------|
| **A** | **Legacy static site** — one giant hand-written file | `index.html` (~4,100 lines, all CSS + JS inline) plus `/assets`, `/videos` | GitHub Pages via `.github/workflows/static.yml` (deploys the repo root on push to `main`) → custom domain `redstonedev.online` (`CNAME`) | Original / currently live source |
| **B** | **New React + Express full-stack app** | `client/` + `server/` + `nginx/` + `docker-compose.yml` | Docker Compose on a VPS (nginx serves the React build, proxies `/api` to Express) | The rebuild target — feature-complete, tested |

Both render the **same landing-page content**. Implementation **B** is the modern one and adds the `/intake` questionnaire + email backend. **The design spec and plan under `docs/superpowers/` describe B.** When you rebuild, treat **B** as the canonical content/behavior source and `index.html` as historical reference only.

---

## 3. Repository Map

```
rs_studio/
├── index.html                     # (A) Legacy static single-file site — full site, inline CSS/JS
├── CNAME                          # redstonedev.online  (GitHub Pages custom domain)
├── assets/                        # logo SVG/PNG, video, first/last frames
├── videos/macbook-explode.mp4     # hero scroll-scrub video (also duplicated in client/public)
│
├── client/                        # (B) React + Vite frontend
│   ├── index.html                 # Vite HTML shell (<div id="root">)
│   ├── vite.config.js             # React plugin, /api proxy → :3001, Vitest config
│   ├── Dockerfile                 # 2-stage: node build → nginx serve
│   ├── public/videos/macbook-explode.mp4
│   └── src/
│       ├── main.jsx               # ReactDOM root + BrowserRouter + tokens.css
│       ├── App.jsx                # Routes: "/" → Home, "/intake" → Intake  (+ Navbar/Footer)
│       ├── styles/tokens.css      # Design tokens + global CSS (nav, footer, buttons, logo anim)
│       ├── components/
│       │   ├── Navbar.jsx         # Fixed nav, scrollspy, hamburger, animated gem logo
│       │   ├── Footer.jsx         # Footer links + contact + logo
│       │   └── ProgressBar.jsx    # Intake step indicator (ARIA progressbar)
│       ├── sections/              # One file (+ .css) per landing section
│       │   ├── Hero.jsx/.css      # Particle canvas + word-reveal headline + CTAs
│       │   ├── MacbookScroll.jsx/.css   # GSAP ScrollTrigger video scrub (sticky)
│       │   ├── Services.jsx/.css  # 6 service cards
│       │   ├── Business.jsx/.css  # Startup vs Enterprise split + live demos
│       │   ├── Process.jsx/.css   # 4-step timeline + animated SVG connector
│       │   ├── Stats.jsx/.css     # Animated count-up stats
│       │   ├── Cases.jsx/.css     # 6 expandable case studies w/ mini animations
│       │   ├── TechStack.jsx/.css # Dual-row infinite marquee
│       │   ├── ROICalculator.jsx/.css  # Interactive ₪ savings calculator
│       │   ├── FAQ.jsx/.css       # Accordion
│       │   └── Contact.jsx/.css   # Contact form + details
│       ├── pages/
│       │   ├── Home.jsx           # Assembles all sections in order
│       │   └── Intake.jsx/.css    # 5-step questionnaire
│       └── tests/                 # Vitest + React Testing Library (Intake.test.jsx)
│
├── server/                        # (B) Express backend
│   ├── src/
│   │   ├── index.js               # Express app, CORS, JSON(16kb), mounts /api/intake, /api/health
│   │   ├── routes/intake.js       # POST / → validate → sendIntakeEmail
│   │   ├── middleware/validate.js # Required-field + email validation → 400 on failure
│   │   └── services/mailer.js     # Nodemailer (Gmail) — formats + sends intake email
│   ├── tests/                     # Jest + Supertest (intake.test.js, validate.test.js)
│   └── Dockerfile                 # node:20-alpine, prod deps only
│
├── nginx/nginx.conf               # Serves React dist, proxies /api → server:3001, 1yr asset cache
├── docker-compose.yml             # server + client services
├── .env.example                   # EMAIL_USER / EMAIL_PASS / RECIPIENT_EMAIL
│
├── docs/superpowers/
│   ├── specs/2026-03-19-rs-studio-webapp-design.md   # The design spec for app B
│   └── plans/2026-03-19-rs-studio-webapp.md          # Task-by-task build plan
│
└── .github/workflows/
    ├── static.yml                 # Deploy repo root to GitHub Pages (app A)
    ├── claude.yml                 # Claude Code GitHub automation
    └── claude-code-review.yml     # Claude PR review automation
```

---

## 4. Tech Stack

### Current app (B)
| Layer | Tech |
|-------|------|
| Frontend framework | **React 18**, **Vite 5**, **React Router 6** |
| Animation | **GSAP 3** (+ ScrollTrigger), raw Canvas 2D, IntersectionObserver, CSS keyframes |
| Backend | **Node.js 20**, **Express 5** |
| Email | **Nodemailer** (Gmail SMTP + App Password) |
| Tests | **Vitest** + React Testing Library (client); **Jest** + Supertest (server) |
| Infra | **Docker** + Docker Compose, **Nginx** (static + reverse proxy) |

### Technologies the studio SELLS / advertises (shown in TechStack marquee & copy)
`Java` · `Spring Boot` · `Apache Kafka` · `MongoDB` · `PostgreSQL` · `Redis` · `AWS` · `Docker` · `Kubernetes` · `Claude AI` · `OpenAI` · `LangChain` · `Python` · `React` · `Next.js` · `n8n` · `Zapier` · `MCP Protocol` · `FastAPI` · `Qdrant` · WhatsApp Business API · Telegram Bot API · Twilio · REST · GraphQL

> Note the distinction: the site itself is built in React/Express, but the studio markets a much broader enterprise/AI stack representing what it builds *for clients*.

---

## 5. The Studio's Services (Full Explanation)

The site presents **6 core services**. Copy below is taken verbatim from `Services.jsx` (app B) — this is the authoritative wording.

### 5.1 Agentic AI Automation ⭐ (tagged "MOST POPULAR")
> "We build self-correcting pipelines that don't just move data — they reason about it. Using n8n, custom Python agents, and LLM orchestration, your workflows handle exceptions, validate outputs, and loop back when something looks wrong."
- **Metrics:** ⚡ 80% admin hours eliminated · ✓ Zero manual data entry errors
- **Example preview:** _"Invoice-to-ERP Pipeline — PDF invoices OCR'd, validated by LLM, pushed directly to accounting software. Zero human touch."_
- **CTA:** Explore Automation

### 5.2 Intelligent Bots
> "Custom-trained agents on Claude AI and OpenAI that handle judgment-based tasks—not just FAQs. Available 24/7 on WhatsApp, Telegram, and Web. 60% of support queries resolved instantly with consistent brand voice."
- **Metrics:** ⚡ 60% support load eliminated · ✓ 24/7 lead qualification
- **Example preview:** _"Real Estate Closer Bot — WhatsApp bot qualifies leads, checks budget/location match, books Calendly in 90 seconds flat."_
- **CTA:** Explore Bots

### 5.3 Database Architecture
> "High-performance data layers designed for the AI era. We architect MongoDB, PostgreSQL, Redis, and Kafka stacks optimized for RAG retrieval, LLM training, and high-throughput event processing — built by engineers who've run these systems in production banking environments."
- **Metrics:** ⚡ Millisecond query speeds · ✓ 99.9% availability SLA
- **Example preview:** _"E-Commerce Event Layer — PostgreSQL + Redis handling 10,000+ concurrent users with real-time inventory sync."_
- **CTA:** Explore Architecture

### 5.4 High-Velocity Web Development
> "React and Next.js applications built for conversion, not just aesthetics. Perfect Lighthouse scores, SEO-optimized structure, and dashboards that give your team real-time intelligence — not static reports."
- **Metrics:** ⚡ 100/100 Lighthouse score · ✓ Built for AI integration from day 1
- **Example preview:** _"Executive Dashboard — Private portal showing automation ROI, bot performance, and system health in real-time."_
- **CTA:** Explore Web Dev

### 5.5 System Integrations
> "We eliminate data silos by connecting your entire stack via REST, GraphQL, and MCP (Model Context Protocol) — a more extensible and secure integration architecture than standard API-only approaches. One source of truth, finally."
- **Metrics:** ⚡ No more copy-paste between tools · ✓ Real-time cross-platform sync
- **Example preview:** _"Omnichannel Sync — Shopify sale triggers shipping label, HubSpot CRM update, and Slack notification simultaneously."_
- **CTA:** Explore Integrations

### 5.6 AI Strategy & Consulting
> "For CEOs and founders who know AI matters but don't know where to start without wasting budget. We deliver a concrete audit with 3-6-9 month milestones, ROI projections, and zero 'shiny object' distractions."
- **Metrics:** ⚡ Avg ₪15,000/month saved post-launch · ✓ Fixed-fee audit
- **Example preview:** _"2026 AI Readiness Audit — Law firm received 5 automation wins identified in a 2-day audit, implemented over 6 weeks."_
- **CTA:** Explore Consulting

> The README also lists these under slightly different names (e.g. "⚡ AI Automation", "🌐 Web Development", "🔗 System Integrations", "🧠 AI Consulting & Roadmap"). The **intake form** offers them as: _Agentic AI Automation, Intelligent Bots (WhatsApp/Telegram/Web), Database Architecture, Web Development, System Integrations, AI Consulting & Roadmap._ Keep one canonical naming set on rebuild.

---

## 6. Target Industries & Use Cases

The README documents **6 target industries**, each with a pain point, quantified results, and solutions. These are the studio's primary market segments — valuable for landing-page vertical pages and ad targeting.

| Industry | Core pain point | Headline results | Solutions offered |
|----------|-----------------|------------------|-------------------|
| 🍽️ **Restaurant & Cafe** | 3+ hrs/day answering repetitive phone calls (menu, reservations, hours) | 12 hrs/wk freed · 0 missed inquiries · 35% fewer no-shows · ~₪12K/mo saved | WhatsApp bot for menu/reservations/FAQ · reminder SMS · Google Reviews auto-response |
| 🏢 **Real Estate Agency** | 60% of leads go cold waiting 24h+ for callback | 90-sec response · +40% qualified showings · always-current CRM · 3× showings | Instant AI lead-response bot · property matching & scheduler · CRM auto-update + lead scoring |
| 🛒 **E-Commerce Store** | Support drowning in "where's my order?"; no after-hours coverage | 80% fewer tickets · 3× faster resolution · 24/7 | Order-tracking & returns bot · abandoned-cart follow-up · post-purchase upsell/review pipeline |
| ⚖️ **Law & Accounting Firm** | Intake calls eat 3 hrs/day; manual doc prep | 5 hrs/day saved · 24/7 intake · 30-sec doc gen · ~₪6K/mo saved | AI client-intake bot · doc generation · automated billing/payment follow-ups |
| 🏥 **Healthcare Clinic** | 35% no-show rate; after-hours calls hit voicemail | 60% fewer no-shows · reception freed · after-hours booking | 24/7 booking bot · multi-step reminders (48h/24h/2h) · post-visit feedback pipeline |
| 📊 **B2B Service Business** | 4 hrs to write each proposal; manual follow-ups; dropped leads | 10-min proposals · zero dropped leads · 40% shorter sales cycle | AI proposal generator from call notes · CRM-triggered follow-ups · lead-qualification bot |

---

## 7. The Landing Page — Section by Section

Assembled in `client/src/pages/Home.jsx`, wrapped by `Navbar` (top) and `Footer` (bottom) from `App.jsx`. Render order and behavior:

### 0. Navbar (`components/Navbar.jsx`)
- Fixed top bar, transparent → solid dark blur after 80px scroll (`.scrolled`).
- **Scrollspy:** IntersectionObserver highlights the active nav link.
- Links: Services · For Business · How It Works · Tech · Contact · **"Start a Project →"** (button → `/intake`).
- Mobile hamburger → full-screen slide-in menu.
- **Logo:** inline SVG gem/diamond with two counter-rotating animated stroke rings + gold center jewel (see Design System).

### 1. Hero (`sections/Hero.jsx`)
- **Full-screen `<canvas>` particle system** (40 mobile / 90 desktop particles, red + gold, connect with lines within 130px, drift upward, gently attracted toward the cursor within 300px).
- **Headline (word-by-word reveal):** _"WE BUILD INTELLIGENT SYSTEMS THAT WORK WHILE YOU SLEEP"_ — staggered `transition-delay` per word.
- **Eyebrow:** `// BAT YAM, ISRAEL · WORLDWIDE CLIENTS · EST. 2020`
- **Subhead:** _"Red Stone Dev Studio delivers agentic AI automation, intelligent bots, and production-grade software for businesses that want to lead—not follow. Fixed prices. Live in weeks. ROI you can measure."_
- **CTAs:** "See Our Work" (→ `#services`) · "Start a Project →" (→ `/intake`).
- Founder badges + bouncing scroll-down indicator.

### 2. MacbookScroll (`sections/MacbookScroll.jsx`)
- Sticky/pinned section; **GSAP ScrollTrigger scrubs a video's `currentTime` to scroll progress** (`macbook-explode.mp4`).
- Three timed overlay labels fade in/out across the scroll: **AI Automation** (~15%), **Intelligent Bots** (~40%), **Production-Grade Architecture** (~65%).
- Handles iOS autoplay unlock (touchstart), mobile scroll-normalization, and cleans up all triggers on unmount.

### 3. Services (`sections/Services.jsx`)
- Section label `// WHAT WE BUILD`, title **"SIX WAYS WE TRANSFORM YOUR BUSINESS"**.
- 6 service cards (§5) with icon, title, description, metrics, an example "preview" line, and CTA.
- IntersectionObserver reveal animation with staggered delays.

### 4. Business (`sections/Business.jsx`)
- Label `// WHO WE BUILD FOR`, title **"AI THAT ACTUALLY MOVES THE NEEDLE"**.
- **Split A — Small Business & Startups:** headline _"You Don't Need a Tech Giant's Budget to Have an AI Department"_; 6 benefit bullets; price badge **"Starting from ₪1,500 / month · Fixed price · No surprises"**. Visual = **live animated fake chat dashboard** (`FakeDashboard`) cycling a bot/user conversation with metrics (LEADS 1,420 · AUTOMATED 85% · HOURS SAVED 214h).
- **Split B — Enterprise · Banking · Finance:** headline _"Built for the Complexity of Real Business"_; 6 enterprise bullets (Kafka event processing, private LLM, compliance/audit, MCP into banking/ERP, internal AI dev tools, multilingual RTL); badge **"Custom pricing · NDA available · On-premises deployment option"**. Visual = **animated SVG network diagram** (`NetworkDiagram`) with an "AI Agent" hub pulsing packets to CRM/ERP/Kafka/DB/Bot/API nodes.

### 5. Process (`sections/Process.jsx`)
- Label `// THE PROCESS`, title **"FROM FIRST CALL TO LIVE SYSTEM"**.
- 4 steps with animated SVG connector line that draws on scroll:
  1. **Discovery Call** `[ FREE · DAY 1 ]` — 30 min, map pain points, top 3 wins. Includes: opportunity map, rough timeline, ballpark budget.
  2. **Audit & Architecture** `[ WEEK 1 ]` — technical blueprint, fixed-price proposal, kickoff.
  3. **Build & Integrate** `[ WEEKS 2–4 ]` — iterative dev, weekly live demos, full Git history, code ownership, documented APIs.
  4. **Deploy & Optimize** `[ GO-LIVE + 30 DAYS ]` — production deploy, monitoring dashboard, **30-day hypercare**.

### 6. Stats (`sections/Stats.jsx`)
- Count-up animation (easeOutQuad, triggers at 50% visibility):
  - **80%** — Average manual workload eliminated per client
  - **3×** — Average ROI within 6 months
  - **200+** — Automation pipelines & integrations shipped to production
  - **24/7** — Uptime on all managed AI systems and bots

### 7. Cases (`sections/Cases.jsx`)
- Label `// REAL WORK EXAMPLES`, title **"SEE THE SYSTEMS WE BUILD"**.
- **6 expandable case-study panels** (accordion; each opens one at a time), each with a unique mini-animation, client/problem/what-we-built/tech-used metadata, and a result:
  1. **Invoice-to-ERP Pipeline** (canvas data-stream) — 500+ invoices/mo; 45 min → 8 sec; Python, Claude API, n8n, REST, AWS Lambda.
  2. **Real Estate Closer Bot** (orbiting pulse) — Tel Aviv agency; 4 hr → 90 sec response, +23% viewings; Claude AI, Twilio, Node.js, MongoDB, Calendly.
  3. **E-Commerce Event Layer** (grid-rise) — 2.8s → 180ms page load, 10,000+ concurrent; PostgreSQL, Redis, Kafka, AWS RDS, Docker.
  4. **Executive Intelligence Dashboard** (glass bar cards) — SaaS CEO; 3 hr → 0 reporting prep; React, Next.js, Node, MongoDB, Chart.js, AWS.
  5. **Omnichannel Commerce Sync** (SVG neural link) — 4 manual steps/order eliminated, 2,000 actions/mo saved; n8n, Shopify/HubSpot/Slack APIs, REST, MCP.
  6. **AI Readiness Audit** (scanning reveal) — 45-person law firm; ₪15,000/mo identified in 48h; workshop/process-mapping/ROI-modeling.

### 8. TechStack (`sections/TechStack.jsx`)
- Label `// OUR TOOLS`, title **"WE WORK WITH THE BEST"**.
- Two infinite marquee rows (opposite directions) of the 20 technologies listed in §4.

### 9. ROICalculator (`sections/ROICalculator.jsx`)
- Label `// CALCULATE YOUR ROI`, title **"HOW MUCH IS MANUAL WORK COSTING YOU?"**.
- Interactive inputs: team size (1–50 slider), hourly rate ₪ (number), hours/week on manual tasks (1–40 slider).
- **Formula:** `monthlyCost = team × rate × hours × 4.33`; `savings = cost × 0.80`; `firstYearROI = savings / 1500`. Investment shown as "from ₪1,500".
- Outputs current monthly cost, estimated savings, monthly investment, first-year ROI multiplier. CTA → `#contact`.

### 10. FAQ (`sections/FAQ.jsx`)
- Label `// COMMON QUESTIONS`, title **"YOUR QUESTIONS, ANSWERED"**. 6-item accordion:
  1. How is Red Stone different from a regular agency? (anti-consultancy, fixed price, production-first, banking background)
  2. How long to go live? (most 2–4 wks; simple bot 1 wk; invoice pipeline 2–3 wks; complex enterprise 6–10 wks)
  3. Is AI safe for banking/financial data? (private infra, Ollama/AWS Bedrock, audit logging, compliance)
  4. Do I need to replace current software? (no — integrate on top; connect 3–5 existing tools)
  5. Hebrew/RTL support? (yes, native; + English/Ukrainian/Russian; local Israeli context)
  6. What if something breaks after launch? (30-day hypercare free, then optional retainer; you own the code)

### 11. Contact (`sections/Contact.jsx`)
- Title **"READY TO BUILD SOMETHING INTELLIGENT?"** — "First consultation is free. Fixed prices. Live in weeks. Real ROI."
- **Contact form** (name, email, company, service interest, monthly budget, project message). ⚠️ Currently **front-end only** — `handleSubmit` just sets a success state with a `// TODO: wire to API` comment. Only the `/intake` form actually calls the backend.
- Contact details: phone/WhatsApp, LinkedIn, location, response time, confidentiality/NDA note, and a secondary CTA **"Fill Out Full Brief →"** → `/intake`.

### 12. Footer (`components/Footer.jsx`)
- Logo + tagline, three link columns (Services / Company / Contact), copyright **© 2026 Red Stone Dev Studio · Semion Rutshtein**, "Built with AI · Deployed with Pride · 🔴 Made in Israel".

---

## 8. The Client Intake System

`/intake` route (`pages/Intake.jsx`) — the primary lead-capture funnel. A **5-step questionnaire** with a top progress bar (`ProgressBar.jsx`, ARIA `progressbar`).

| Step | Fields | Required? |
|------|--------|-----------|
| **1 — Services** | Multi-select cards: Agentic AI Automation, Intelligent Bots (WhatsApp/Telegram/Web), Database Architecture, Web Development, System Integrations, AI Consulting & Roadmap | ≥1 selected |
| **2 — Business** | Industry (dropdown: Restaurant & Cafe, Real Estate, E-Commerce, Law & Accounting, Healthcare, B2B Services, Other); Company size (radio: Solo / 2–10 / 11–50 / 50+); Current tools (text) | industry + companySize |
| **3 — Problem** | Biggest pain point (textarea); What you've already tried (textarea, optional) | painPoint |
| **4 — Scope** | Budget (radio: Under $1,000 / $1,000–4,999 / $5,000–15,000 / $15,000–50,000 / $50,000+); Timeline (radio: ASAP / 1–3 months / 3–6 months / No rush); Source (dropdown: Google/LinkedIn/Referral/Social/Other) | budget + timeline |
| **5 — Contact** | Full name, Email (regex-validated), Company name, Phone/WhatsApp (optional) | name + valid email + company |

**Behavior**
- Validation runs on **Next / Submit** click (not on blur); inline errors under each field.
- Back button preserves all state; form state held in a single `form` object via `useState`.
- On submit → `POST /api/intake` (JSON). Success → dedicated success screen ("Brief Received — Semion will be in touch within 24 hours" + "Back to Home").
- On error → stays on Step 5, all fields preserved, inline message: _"Something went wrong. Please try again or email us at semion@redstonedev.online"_. No auto-retry.
- Budget uses **USD** ranges here, while the rest of the site quotes **₪ (ILS)** — see [§13](#13-known-inconsistencies-to-resolve-on-rebuild).

---

## 9. Backend / API

Express app (`server/src/index.js`): CORS enabled, JSON body limit 16kb.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/intake` | POST | Validate body → send formatted email → `200 {ok:true}` |
| `/api/health` | GET | `{ ok: true }` health check |

**Validation** (`middleware/validate.js`) → `400` on failure:
- `services` must be a non-empty array of non-empty strings.
- Required non-empty strings: `industry`, `companySize`, `painPoint`, `budget`, `timeline`, `name`, `email`, `company`.
- `email` must match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.

**Mailer** (`services/mailer.js`):
- Nodemailer Gmail transport using `EMAIL_USER` / `EMAIL_PASS` (**Gmail App Password**, needs 2FA).
- Sends to `RECIPIENT_EMAIL`. Subject: `New Client Intake — {company} ({services})`.
- Strips CR/LF from user input into the subject (**email-header-injection guard**) — keep this on rebuild.
- Body is a plain-text formatted brief (contact / services / business profile / problem / scope). Failure → route returns `500`.

**Tests:** `server/tests/intake.test.js` (Supertest route tests) + `validate.test.js`; client `src/tests/Intake.test.jsx` (Vitest + RTL).

---

## 10. Design System

Tokens live in `client/src/styles/tokens.css` (app B) and inline in `index.html` (app A). **Dark theme, red + gold on near-black.**

### Colors
| Token | Hex | Use |
|-------|-----|-----|
| `--bg-deep` | `#0A0A0F` | Page background |
| `--bg-section` | `#0F0F16` | Alternate section bg |
| `--bg-card` | `#13131C` | Card background |
| `--red-dark` | `#C0392B` | Primary brand red (buttons, accents) |
| `--red-bright` | `#E74C3C` | Bright red (hover, highlights) |
| `--gold` | `#F39C12` | Accent gold (eyebrows, jewel) |
| `--gold-muted` | `#B7860D` | Muted gold |
| `--text-primary` | `#F0EDE8` | Body text (warm off-white) |
| `--text-muted` | `#9B9A96` | Secondary text |
| `--border` | `#2A2A35` | Hairline borders |
| `--glow-red` | `rgba(231,76,60,0.35)` | Red glow/shadow |
| `--glow-gold` | `rgba(243,156,18,0.25)` | Gold glow |

> The README lists a couple of extra tokens used in the legacy static site (e.g. `--green #27AE60`, `--green-bright #2ECC71`, `--bg-card-2 #16161F`). The React `tokens.css` is the leaner, authoritative set.

### Typography (Google Fonts)
| Token | Font | Use |
|-------|------|-----|
| `--font-hero` / `--font-display` | **Bebas Neue** | All headings, section titles, logo, hero |
| `--font-body` / `--font-ui` | **Nunito** (300/400/600/700) | Body copy, UI |
| `--font-mono` / `--font-code` | **JetBrains Mono** | Eyebrows (`// LABELS`), tech badges, code |

### Layout & motifs
- Container `max-width: 1280px`, padding `0 24px`; sections `padding: 120px 0`.
- **Section watermarks:** giant faint Bebas numbers `01`–`08` behind each section.
- **Textures:** fixed SVG fractal-noise overlay (opacity 0.03); per-section top "glow" line that lights red on hover; radial glows.
- **Cursor glow:** a soft radial red glow following the pointer (legacy).
- Buttons: `.btn-primary` (solid red, pulsing glow keyframe) and `.btn-secondary` (outline). Square corners (`border-radius: 0`).
- Custom red scrollbar; red `::selection`; red focus-visible outlines.

### Animated logo (inline SVG — reused in Navbar & Footer)
- Gem/diamond: 4 triangular facets (red gradients) + a **gold center jewel**.
- **Two animated stroke rings:** `logo-ring-a` (red→gold flowing dash, clockwise ~3s) and `logo-ring-b` (gold dash, counter-clockwise ~2.2s). Whole logo has a breathing red→gold drop-shadow glow (`logo-glow`, 2.5s).

### Key animation catalogue
`logo-glow`, `logo-ring-a/b`, `pulse-glow` (CTA), `reveal` / `revealed` (IntersectionObserver fade-up), hero word-reveal (staggered), hero particle canvas + connection lines, GSAP video scrub + label timelines (MacbookScroll), Stats count-up (easeOutQuad), Process SVG connector draw-on-scroll, Business fake-chat + network packet SVG, Cases per-panel canvas/CSS/SVG animations, TechStack dual marquee, FAQ/Cases accordion height transitions.

---

## 11. Deployment & Infrastructure

### App A (legacy static — currently the live one)
- `.github/workflows/static.yml`: on push to `main`, uploads the **entire repo root** as a Pages artifact and deploys to **GitHub Pages**.
- `CNAME` → **redstonedev.online** (custom domain).
- No build step — `index.html` is served as-is.

### App B (React + Express — Docker)
- **`docker-compose.yml`** — two services:
  - `server`: built from `server/Dockerfile` (node:20-alpine, prod deps), `env_file: .env`, exposes `3001` internally.
  - `client`: built from `client/Dockerfile` (2-stage: `npm run build` → nginx), publishes port **80**, depends on `server`.
- **`nginx/nginx.conf`**: serves the React `dist`; `location /api/` → `proxy_pass http://server:3001`; SPA fallback `try_files … /index.html`; 1-year immutable cache for static assets.
- **Vite dev proxy** (`vite.config.js`): `/api` → `http://localhost:3001` for local dev.
- **Env (`.env`, from `.env.example`):** `EMAIL_USER`, `EMAIL_PASS` (Gmail App Password), `RECIPIENT_EMAIL`.
- **VPS deploy:** `git clone` → `cp .env.example .env` (fill in) → `docker-compose up -d --build`.

---

## 12. Business Facts & Contact

| | |
|---|---|
| **Studio** | Red Stone Dev Studio (a.k.a. Red Stone Studio / RS Studio) |
| **Founder** | Semion Rutshtein — Founder & Lead Architect |
| **Location** | Bat Yam, Tel Aviv area, Israel — serving clients worldwide |
| **Founded** | README says **2025**; Hero eyebrow says **EST. 2020** (reconcile — see §13) |
| **Email** | `semion@redstonedev.online` (site/intake) · `redstone.dev.studio@gmail.com` (README) |
| **Phone / WhatsApp** | +972-058-679-9369 |
| **LinkedIn** | linkedin.com/in/semion-rutshtein-5091b31b0 |
| **Domain** | redstonedev.online |
| **Languages** | Hebrew (RTL), English, Russian, Ukrainian |
| **Time to live** | 2–4 weeks typical |
| **Pricing anchors** | Small business from **₪1,500/mo** fixed; enterprise custom; intake budgets in USD |
| **Guarantees** | Free first consult · fixed-price quote (within 48h per README) · 30-day hypercare · NDA available · you own the code |

---

## 13. Known Inconsistencies to Resolve on Rebuild

These are real conflicts in the current repo — decide the canonical value for each during the rebuild:

1. **Two live implementations** (static `index.html` via Pages vs React app via Docker). Pick one; the Pages workflow currently deploys the legacy site, not the React app.
2. **Founding year:** README = **2025**; Hero eyebrow = **EST. 2020**.
3. **Contact email:** `semion@redstonedev.online` (site) vs `redstone.dev.studio@gmail.com` (README).
4. **Currency mismatch:** intake budget ranges are in **USD** ($); everything else (ROI calc, pricing, case studies, consulting metric) is in **₪ ILS**.
5. **Service naming** differs across README / Services section / intake list — standardize one set.
6. **Contact form is a dead end:** `Contact.jsx` `handleSubmit` is a `// TODO` — it fakes success and never hits the API. Only `/intake` posts to the backend. Either wire it to `/api/intake` (or a new endpoint) or remove it in favor of the intake funnel.
7. **Company name:** "Red Stone Studio" (README title) vs "Red Stone **Dev** Studio" (site/logo/footer). Pick one.
8. **Stats vs README numbers:** e.g. "200+ pipelines shipped" (Stats) vs "avg 15+ hrs saved/week" (README) — keep claims consistent and defensible for a client-facing launch.
9. **Duplicate video asset:** `videos/macbook-explode.mp4` and `client/public/videos/macbook-explode.mp4` are identical copies.

---

## 14. Rebuild Checklist

When rebuilding with new skills / a new front-end + features, preserve or intentionally decide on:

- [ ] **Content:** all 6 services (§5), 6 industries (§6), 6 case studies, 6 FAQs, 4 process steps, 4 stats — copy captured above.
- [ ] **Design language:** dark + red/gold, Bebas/Nunito/JetBrains Mono, animated gem logo, watermark numbers, glow motifs (§10).
- [ ] **Signature interactions:** hero particle canvas, GSAP video-scrub section, count-up stats, expandable case panels, dual marquee, ROI calculator, accordions.
- [ ] **Lead funnel:** the 5-step `/intake` questionnaire + email-on-submit backend (§8–9). Keep the header-injection sanitization and server-side validation.
- [ ] **Deploy target:** decide Pages-static vs Docker/VPS; keep `redstonedev.online`.
- [ ] **Resolve every item in §13** before publishing to real clients.
- [ ] **New-launch gaps to consider adding** (currently out of scope per the spec): admin/CRM for submissions, analytics, blog/CMS, real multi-language (RTL) site, payment/booking, wiring the Contact form, testimonials/logos, case-study proof, privacy policy/legal.

---

_Reference compiled from the current `rs_studio` repo: `index.html`, `client/`, `server/`, `nginx/`, `docker-compose.yml`, `README.md`, and `docs/superpowers/` spec + plan._
