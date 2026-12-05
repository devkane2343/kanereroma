"use client"

import { useState, useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ExternalLink, Github, ChevronLeft, ChevronRight, ArrowUpRight, X } from "lucide-react"

type CaseStudy = {
  role: string
  timeline?: string
  overview: string
  challenge: string
  approach: string[]
  features: { title: string; detail: string }[]
  impact: string[]
  techStack: { label: string; items: string[] }[]
}

type Project = {
  title: string
  description: string
  image: string
  logo?: string
  gallery?: string[]
  tags: string[]
  liveUrl: string
  githubUrl: string
  client?: string
  featured?: boolean
  details?: CaseStudy
}

const projects: Project[] = [
  {
    title: "Simple HQ — HR, Payroll & Operations",
    client: "Simple.biz (internal) · sole developer",
    description:
      "The company's HR, payroll and operations platform for 1,200+ active employees, designed and built end to end as sole developer (2,880+ commits). It runs the weekly pay cycle from Hubstaff hours to payouts across six payment processors, plus attendance, benefits, onboarding and offboarding, with Penny, a Claude assistant, built in.",
    featured: true,
    image: "/projects/Simple.biz/HRIS - 1.png",
    gallery: [
      "/projects/Simple.biz/HRIS - 1.png",
      "/projects/Simple.biz/HRIS - 2.png",
      "/projects/Simple.biz/HRIS - 3.png",
      "/projects/Simple.biz/HRIS - 4.png",
      "/projects/Simple.biz/HRIS - 5.png",
      "/projects/Simple.biz/HRIS - 6.png",
      "/projects/Simple.biz/HRIS - 7.png",
      "/projects/Simple.biz/HRIS - 8.png",
      "/projects/Simple.biz/HRIS - 9.png",
    ],
    tags: ["Next.js 16", "Supabase", "Claude API", "MCP", "n8n", "NextAuth"],
    liveUrl: "#",
    githubUrl: "#",
    details: {
      role: "Sole Full-Stack Developer & Systems Architect",
      timeline: "Nov 2025 — Present · Production",
      overview:
        "Simple HQ (formerly Simple HRIS) is built around Simple.biz's own weekly pay cycle, which off-the-shelf HR software doesn't run: Hubstaff hours go through per-department KPI and bonus rules, are checked against a roster HQ owns, and are paid out over several payment rails in each person's settlement currency. Employees, managers, HR, payroll, the CEO, contractors and admins each get their own portal in the same app.",
      challenge:
        "The pay cycle ran on spreadsheets, and the payroll team needed to see what was wrong before money moved. A remote, Philippines-based workforce needed to check pay, hours, bonuses and documents from their phones. All of it had to be secure, auditable and reliable enough to pay 1,200+ people on schedule.",
      approach: [
        "Modelled the business in Supabase PostgreSQL: ~160 tables, 110+ triggers, Row-Level Security and Realtime, behind 460+ API route handlers.",
        "Built a seven-step Payroll Wizard with validation, unusual-pay scoring and a bank-mismatch guardrail with AI summaries.",
        "Integrated the Hubstaff API for hours and the Perfect Attendance Bonus, and synced onboarding from the hiring database.",
        "Moved side effects into n8n: 29 email notification workflows through Gmail with a logged outbox.",
        "Secured it with Google Workspace SSO (NextAuth, JWT), RBAC across 10 roles with feature-level permissions, impersonation and audit logging, and ran OWASP-based security audits with tracked remediation.",
        "Shipped behind migration-gated deploys, GitHub Actions CI, 29 scheduled Vercel Cron jobs and 11,000+ automated test cases.",
        "Started HQ Tracker, a Tauri v2 / Rust desktop time tracker that will write hours straight into HQ and replace Hubstaff.",
      ],
      features: [
        { title: "Payroll Wizard", detail: "Seven steps from hours to approval, with unusual-pay scoring and a bank-mismatch guardrail." },
        { title: "Payment dispatch", detail: "Payouts across six processors, including Wise and bank wires, with bulk-upload files and emailed PDF paystubs." },
        { title: "Attendance & leave", detail: "Hubstaff-driven Perfect Attendance Bonus, time adjustments and leave approvals." },
        { title: "Benefits & lifecycle", detail: "Medical Emergency Savings Account (MESA), onboarding, and offboarding automation with final pay." },
        { title: "Document generation", detail: "COE, contracts and termination letters generated with pdf-lib." },
        { title: "Penny AI assistant", detail: "A Claude (Anthropic API) assistant on five surfaces with per-user daily quotas." },
        { title: "External API & MCP", detail: "A REST API with per-key field grants and a Model Context Protocol server." },
        { title: "Mission modules", detail: "Gift Tracker and Orphanage budget tracked as first-class data." },
      ],
      impact: [
        "Runs HR and payroll for 1,200+ active employees from one platform.",
        "Replaced the spreadsheets the weekly pay cycle used to run on.",
        "11,000+ automated test cases and a public status page (Upptime).",
        "Connected Google Sheets, Google Chat, Google Workspace Admin, Hubstaff and monday.com.",
      ],
      techStack: [
        { label: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "React Flow"] },
        { label: "Backend", items: ["Supabase (PostgreSQL, RLS, Realtime)", "Route Handlers", "NextAuth (JWT)", "Zod"] },
        { label: "AI & APIs", items: ["Claude API", "MCP server", "REST API", "Hubstaff API"] },
        { label: "Automation", items: ["n8n", "Gmail", "Google Workspace APIs", "monday.com"] },
        { label: "Documents & data", items: ["pdf-lib", "SheetJS", "CSV import"] },
        { label: "Ops & quality", items: ["Vercel (Cron)", "GitHub Actions", "Sentry", "Upptime"] },
        { label: "Desktop companion", items: ["HQ Tracker", "Tauri v2", "Rust", "SQLite"] },
      ],
    },
  },
  {
    title: "Locale Launchpad",
    client: "Locale Homes Australia (Locale Group) · Perth, WA",
    description:
      "The internal operations platform for an Australian new-homes sales, finance and wealth group. One Next.js 16 app unifies HubSpot, monday.com, SharePoint and builder data for sales, marketing, HR, accounting and operations, with Jarvis, an Azure OpenAI assistant, built in.",
    image: "/projects/Locale/launchpad-cover.svg",
    gallery: ["/projects/Locale/launchpad-cover.svg"],
    tags: ["Next.js 16", "Supabase", "Azure OpenAI", "HubSpot", "monday.com", "Entra ID"],
    liveUrl: "#",
    githubUrl: "#",
    details: {
      role: "Lead Developer · ~61% of commits in a two-developer team",
      timeline: "Sep 2026 — Present",
      overview:
        "Locale Launchpad is the one internal app for Locale Group's sales, marketing, HR, accounting and operations teams. It mirrors the business's CRM and project boards into its own Supabase database, adds the tools those teams were missing (a builder-catalogue quote builder, ad attribution, a live org chart) and puts an AI assistant over the company's own knowledge base.",
      challenge:
        "The group's data lived across HubSpot, 17 monday.com boards, SharePoint and the builders' own portals, each with its own API limits. Teams needed one fast, trustworthy view without anything writing back to the source systems, and the AI assistant had to be useful without ever seeing commission, pricing or contact data.",
      approach: [
        "Built read-only mirrors of HubSpot and monday.com in Supabase PostgreSQL using incremental change passes with watermarks, refetch queues, lease-based locks and API call budgets.",
        "Scheduled 13 Vercel Cron jobs to keep the mirror current, so every screen reads only from the app's own database.",
        "Delivered Jarvis on Azure OpenAI with tool calling, plus knowledge-base search over SharePoint (Microsoft Graph, Sites.Selected) and PostgreSQL full-text search.",
        "Gave every Jarvis tool a field allow-list, so commission, pricing and contact data never reach the model.",
        "Implemented Microsoft Entra ID single sign-on (OpenID Connect with issuer, audience, nonce and tenant checks) with per-person access grants.",
        "Enabled Row-Level Security on every table with default grants revoked, and gated every PR on CI and CODEOWNERS review.",
      ],
      features: [
        { title: "CRM & board mirror", detail: "HubSpot and monday.com (17 boards, 19,000+ items) synced incrementally into Postgres." },
        { title: "Jarvis AI assistant", detail: "Azure OpenAI with tool calling and SharePoint plus full-text knowledge search." },
        { title: "HomeScope quote builder", detail: "Quotes from builder catalogues (9 builders, 108 boards) with costing, history and agreement PDFs from a custom, dependency-free PDF engine." },
        { title: "Builder portal poller", detail: "Serverless Playwright / headless Chromium on Vercel that reads builders' own portals." },
        { title: "Sales & consultant portal", detail: "Sales pipeline, deal submissions, consultant portal and the Exclusive Land lots board." },
        { title: "Marketing attribution", detail: "Ad spend from Meta, TikTok and LinkedIn tied back to the pipeline." },
        { title: "HR master list", detail: "A live org chart over Supabase Realtime." },
        { title: "Automations & MCP", detail: "n8n workflows for quotes, invoice drafts and tickets, plus an MCP server for integrations." },
      ],
      impact: [
        "Shipped 80 migrations, 160+ tables and 64 API routes in about six weeks.",
        "One app instead of lookups across HubSpot, monday.com and SharePoint, reading only from its own database.",
        "3,100+ automated tests (PGlite), type-checks, secret scanning and a docs gate on every PR.",
        "AI help for every team with no commission, pricing or contact data exposed to the model.",
      ],
      techStack: [
        { label: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
        { label: "Data", items: ["Supabase (PostgreSQL, Realtime, RLS)", "node-postgres", "PGlite"] },
        { label: "AI", items: ["Azure OpenAI", "Tool calling", "Full-text search", "MCP"] },
        { label: "Identity", items: ["Microsoft Entra ID (OIDC)", "Microsoft Graph", "SharePoint"] },
        { label: "Integrations", items: ["HubSpot API", "monday.com API", "Meta / TikTok / LinkedIn APIs", "n8n"] },
        { label: "Infra & quality", items: ["Vercel (Cron)", "Playwright", "GitHub Actions", "CODEOWNERS"] },
      ],
    },
  },
  {
    title: "AI Lead Generation & Outreach Platform",
    client: "APMG Services · Commercial Painters AU (Victoria)",
    description:
      "One Next.js codebase running a role-gated operations console and a public customer portal, with n8n automating the funnel from lead sourcing and Claude-written outreach to sales hand-off. Sourced 8,000+ targeted leads across 93 business categories in two weeks.",
    image: "/projects/APMG/outreach-cover.svg",
    gallery: [
      "/projects/APMG/outreach-cover.svg",
      "/projects/APMG/apmg-portal-1.jpg",
      "/projects/APMG/apmg-portal-2.jpg",
    ],
    tags: ["Next.js 16", "Claude API", "n8n", "Supabase", "Google Cloud", "Vitest"],
    liveUrl: "#",
    githubUrl: "#",
    details: {
      role: "AI Solutions & Innovation Architect · architect and builder",
      timeline: "Jun 2026 — Present",
      overview:
        "An AI-driven lead generation and outreach platform for an Australian commercial painting and property maintenance group. Staff use a role-gated console to source, write to and follow up leads, and prospects land on a branded customer portal. n8n carries the work between the two, from scraping to Gmail delivery to the sales team's inbox.",
      challenge:
        "Outreach had to scale to thousands of businesses without sounding generic, landing in spam, breaching Australia's Spam Act or ever cold-emailing an existing customer. And because mail-gateway link scanners click every link, engagement data had to separate bots from people before anyone acted on it.",
      approach: [
        "Built an ETL pipeline that turns Google Maps, Bing Maps and LinkedIn exports into clean Supabase records: a two-layer column mapper, place-ID de-duplication, email validation, category mapping and source attribution.",
        "Grounded Claude-written emails in per-sector knowledge bases and 8 per-service templates, server-paced under a single rate-limit control and delivered through Gmail via authenticated n8n webhooks.",
        "Set up the outreach domain on Google Workspace with SPF, DKIM and DMARC passing, ran a staged mailbox warm-up, and built RFC 8058 one-click unsubscribe with organisation-level suppression.",
        "Turned \"never cold-email an existing customer\" into a server-side guard: folded 265 customer spellings into 228 real clients, then matched leads on address, mail domain, website and name.",
        "Filtered mail-gateway link scanners by forged User-Agent, click timing and staff cookies before scoring any lead.",
        "Replaced a shared-password login with Google Workspace SSO (OAuth 2.0 / OIDC with PKCE, ID tokens verified against Google's JWKS) and permission-first RBAC with a console audit trail.",
      ],
      features: [
        { title: "Lead ETL pipeline", detail: "Three scraper formats into one clean schema, plus an n8n enrichment workflow for website-only leads." },
        { title: "AI-personalised outreach", detail: "Claude drafts per lead, grounded in sector knowledge, with every send in a per-email ledger." },
        { title: "Existing-customer guard", detail: "Blocks matching leads before send: 529 of 8,077 (6.5%) caught." },
        { title: "Bot-resistant telemetry", detail: "Separated ~1,190 scanner events from ~190 genuine visits in one 28-day window." },
        { title: "Lead scoring & follow-ups", detail: "Portal-intent scoring and up to two Claude-drafted follow-ups, each approved by a person." },
        { title: "Sales hand-off", detail: "One click moves a hot lead to the sales queue and inbox, with Claude Opus enquiry summaries." },
        { title: "Customer portal & assistant", detail: "Consent-gated enquiries and a Claude Haiku assistant behind rate limits, a per-visitor quota and a daily spend kill switch." },
        { title: "Reporting", detail: "Performance and Telemetry dashboards with CSV / PDF export." },
      ],
      impact: [
        "8,000+ targeted leads across 93 business categories sourced in two weeks.",
        "3,400+ personalised sends logged, driving reporting and follow-ups.",
        "529 existing customers kept out of cold outreach before a single send.",
        "Hot leads preserved by Postgres triggers running a SQL port of the scoring logic, verified for parity across 1,890 cases.",
      ],
      techStack: [
        { label: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
        { label: "Data", items: ["Supabase (PostgreSQL, PostgREST, Storage)", "Postgres triggers", "Zod"] },
        { label: "AI", items: ["Claude API (Opus, Haiku)", "Knowledge-base grounding", "Spend guardrails"] },
        { label: "Automation & email", items: ["n8n", "Gmail", "Google Workspace", "Resend", "SPF / DKIM / DMARC"] },
        { label: "Identity", items: ["Google Cloud (OAuth 2.0 / OIDC, PKCE)", "jose (JWT / JWKS)", "Admin SDK", "RBAC"] },
        { label: "Quality & infra", items: ["Vitest", "Playwright", "Vercel (Runtime Cache)"] },
      ],
    },
  },
  {
    title: "Gridline Billing System",
    client: "Built at Simple.biz · for Gridline Software",
    description:
      "An automated monthly billing platform for a Geotab fleet-telematics reseller, replacing manual Excel pivots and QuickBooks keying. Each run processes 100,000+ devices across ~200 customer databases and produces QuickBooks imports and per-vehicle invoice detail, gated by a $0.00 reconciliation check.",
    image: "/projects/Gridline Analytics/GA - 1.png",
    logo: "/gline-logo.png",
    gallery: [
      "/projects/Gridline Analytics/GA - 1.png",
      "/projects/Gridline Analytics/GA - 2.png",
      "/projects/Gridline Analytics/GA - 3.png",
      "/projects/Gridline Analytics/GA - 4.png",
      "/projects/Gridline Analytics/GA - 5.png",
    ],
    tags: ["Python", "Next.js 16", "Azure SQL", "Geotab API", "Entra ID", "QuickBooks"],
    liveUrl: "#",
    githubUrl: "#",
    details: {
      role: "Primary implementer · billing engine and portal",
      timeline: "Nov 2025 — Present · Monthly production runs",
      overview:
        "A billing platform for a reseller of Geotab fleet telematics. A Python engine pulls every customer's devices from Geotab, applies each contract's pricing and produces the month's QuickBooks imports and invoice detail schedules. A Next.js portal on Azure gives staff and customers the dashboards, audit trail and self-service around it.",
      challenge:
        "Billing ran on Excel pivots and manual QuickBooks entry across roughly 200 customer databases. Every customer had its own pricing, add-ons and contract terms; devices were swapped, replaced under RMA or cancelled early mid-month; and any error meant a wrong invoice to a fleet customer.",
      approach: [
        "Built API clients for Geotab MyAdmin and MyGeotab with rate limiting, pagination and parallel fetching.",
        "Encoded per-customer pricing, add-ons, proration, device swaps, RMA replacements and early-termination fees in a Python billing engine.",
        "Added a $0.00 reconciliation gate: invoices only go out when the run balances to the cent.",
        "Cut the exceptions write from over an hour to about 3 minutes (55,285 rows in 181 s) with batched upserts.",
        "Automated Netradyne order intake from a shared mailbox over IMAP with Azure AD app-only OAuth 2.0.",
        "Built the portal in Next.js 16 on Azure App Service with Microsoft Entra ID SSO, and migrated a legacy FastAPI layer to Next.js Route Handlers.",
      ],
      features: [
        { title: "Billing engine", detail: "Per-customer pricing, add-ons, proration, swaps, RMAs and early-termination fees." },
        { title: "QuickBooks output", detail: "QuickBooks imports and per-vehicle invoice detail schedules on every run." },
        { title: "Reconciliation gate", detail: "A $0.00 check before any invoice is released." },
        { title: "Vendor intake", detail: "Netradyne orders read from a shared mailbox. First live run: 36 of 36 messages, 1,241 billing rows, 0 errors." },
        { title: "Staff portal", detail: "Entra ID SSO with app-role mapping, 59 API routes over Azure SQL and Recharts dashboards." },
        { title: "Customer self-service", detail: "argon2id passwords, lockout, session revocation and an append-only audit log." },
      ],
      impact: [
        "100,000+ devices billed per monthly run across ~200 customer databases.",
        "Replaced manual Excel pivots and QuickBooks keying.",
        "Exceptions write cut from over an hour to about 3 minutes.",
        "Netradyne intake live with zero errors on its first run.",
      ],
      techStack: [
        { label: "Billing engine", items: ["Python", "pandas", "mygeotab", "pyodbc", "MSAL", "openpyxl"] },
        { label: "Portal", items: ["Next.js 16", "React 19", "TypeScript", "shadcn/ui", "Recharts"] },
        { label: "Data", items: ["Azure SQL / SQL Server (T-SQL)", "ExcelJS"] },
        { label: "Cloud & identity", items: ["Azure App Service", "Microsoft Entra ID", "Azure DevOps", "argon2id"] },
        { label: "Integrations", items: ["Geotab MyAdmin & MyGeotab", "QuickBooks", "IMAP (Netradyne)", "n8n"] },
      ],
    },
  },
  {
    title: "HQ Tracker — Desktop Time Tracker",
    client: "Simple.biz · desktop companion to Simple HQ",
    description:
      "An in-house desktop time tracker that will replace Hubstaff for Simple.biz and write tracked time straight into Simple HQ's payroll. Tauri v2 with a Rust core and a React window. The desktop shell (10-minute slot timer on the Manila payroll day, SQLite store, tray app) is built; HQ sign-in and sync are next.",
    image: "/projects/Simple.biz/hq-tracker-extended.png",
    gallery: [
      "/projects/Simple.biz/hq-tracker-extended.png",
      "/projects/Simple.biz/hq-tracker-short.png",
    ],
    tags: ["In development", "Tauri v2", "Rust", "React 19", "SQLite", "Vitest"],
    liveUrl: "#",
    githubUrl: "#",
    details: {
      role: "Sole developer · PRD, design and build",
      timeline: "Nov 2026 — Present · In development",
      overview:
        "HQ Tracker is Simple.biz's own replacement for Hubstaff. Workers will sign in with their HQ account, and tracked time will land in an HQ table that the payroll wizard reads directly, so nobody downloads, renames or uploads an export again. This is the desktop app; the API routes, tracker tables and manager review screens live in Simple HQ.",
      challenge:
        "Pay depends on these hours, so the timer has to be exact: credit only real working time, survive sleep, crashes and clock changes, and never lose or double-count a slot, all while running quietly on every worker's Windows PC.",
      approach: [
        "Wrote the PRD for the accounting and payroll teams who asked for it, then built the desktop shell as the first slice.",
        "Kept all timing logic in a plain Rust crate (tracker-core) with no UI dependency, driven by explicit timestamps so it is tested without a clock.",
        "Split tracked time into 10-minute slots on the clock, keyed to the Manila payroll day (fixed UTC+8), matching how HQ stores and pays time.",
        "Credited time by subtracting timestamps, only across gaps of 5 seconds or less, so sleep, hibernation, a frozen process or a clock moved backwards is never paid.",
        "Saved slots to SQLite with gapless per-device numbering, so HQ can treat a missing number as a lost slot; a failed save is kept and retried, oldest first.",
        "Wrapped it in Tauri v2 with a React 19 window in the Simple HQ design, a tray icon, close-to-tray and a single instance.",
      ],
      features: [
        { title: "10-minute slot timer", detail: "Tracked time split into clock-aligned slots on the Manila payroll day." },
        { title: "Honest crediting", detail: "No credit for sleep, hibernation, frozen processes or clock changes." },
        { title: "Local SQLite store", detail: "Gapless per-device slot numbering, merge on relaunch and retry on failed saves." },
        { title: "Tray app", detail: "Tray icon, close-to-tray and a single instance on Windows." },
        { title: "Short & extended views", detail: "A compact timer and a full day view in the Simple HQ design." },
        { title: "HQ integration (next)", detail: "HQ sign-in, live sync into payroll, screenshots, activity and a manager review tab." },
      ],
      impact: [
        "Desktop shell built and tested: 23 Rust tests and 7 UI tests passing.",
        "Designed so tracked hours flow into Simple HQ's payroll with no exports.",
        "One identity: workers use their HQ account, so there is no second roster to keep in sync.",
        "The plan: retire Hubstaff once a parallel run proves the hours match.",
      ],
      techStack: [
        { label: "Desktop core", items: ["Rust", "Tauri v2", "rusqlite (SQLite)", "Single-instance plugin"] },
        { label: "Window", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4"] },
        { label: "Quality", items: ["cargo test", "Vitest"] },
        { label: "Server side (in HQ)", items: ["Next.js 16", "Supabase", "Simple HQ API"] },
      ],
    },
  },
  {
    title: "Commercial Painters AU Website",
    client: "APMG Services · commercialpaintersau.com.au",
    description:
      "A fully static Next.js site of ~1,440 pages for a Melbourne commercial painting contractor, including VIC and QLD area hubs generated from a 1,387-suburb dataset. Technical SEO end to end (JSON-LD, XML sitemap, llms.txt, Google Tag Manager, Search Console), indexed by Google since September 2026.",
    image: "/projects/APMG/cp-site-1.jpg",
    gallery: [
      "/projects/APMG/cp-site-1.jpg",
      "/projects/APMG/cp-site-2.jpg",
      "/projects/APMG/cp-site-3.jpg",
      "/projects/APMG/cp-site-4.jpg",
    ],
    tags: ["Next.js", "Static generation", "Technical SEO", "JSON-LD", "GSAP", "Vitest"],
    liveUrl: "https://www.commercialpaintersau.com.au",
    githubUrl: "#",
    details: {
      role: "Developer · built end to end",
      timeline: "2026 · Live and indexed since September 2026",
      overview:
        "The public website for Commercial Painters, APMG's commercial painting brand: service pages, documented case studies, a blog, and generated area hubs for the regions and suburbs it serves across Victoria and Queensland, all pre-rendered as static pages.",
      challenge:
        "Commercial clients search by suburb and by building type, so the site needed real coverage of hundreds of locations without thin, duplicated pages, and it had to be fast, crawlable and measurable from day one.",
      approach: [
        "Generated VIC and QLD area hubs from a 1,387-suburb dataset, grouped into regions.",
        "Pre-rendered the whole site with static generation: ~1,440 pages.",
        "Added JSON-LD structured data, an XML sitemap and llms.txt for search engines and AI crawlers.",
        "Wired up Google Tag Manager and Google Search Console for measurement and indexing.",
        "Covered the site with Vitest unit tests and Playwright end-to-end tests.",
      ],
      features: [
        { title: "Area hubs", detail: "Region and suburb pages generated from a 1,387-suburb dataset." },
        { title: "Case studies", detail: "Documented projects: the site, the constraints, access and the outcome." },
        { title: "Structured data", detail: "JSON-LD across the business, services and pages." },
        { title: "Crawl surface", detail: "XML sitemap plus llms.txt for AI search." },
      ],
      impact: [
        "~1,440 static pages live and indexed by Google since September 2026.",
        "One site covering metropolitan Melbourne, regional Victoria and Queensland.",
      ],
      techStack: [
        { label: "Frontend", items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "GSAP"] },
        { label: "SEO", items: ["Static generation", "JSON-LD", "XML sitemap", "llms.txt"] },
        { label: "Analytics", items: ["Google Tag Manager", "Google Search Console"] },
        { label: "Quality", items: ["Vitest", "Testing Library", "Playwright"] },
      ],
    },
  },
  {
    title: "Investor Operations Automation",
    client: "Powerhouse Ventures · Sydney",
    description:
      "AI-driven investor operations on Softr, Attio, n8n and DocsAutomator: fund management, bidding workflows, investor onboarding, document generation, receipt confirmations and email communications, connected through APIs and webhooks to cut manual administration.",
    image: "/bid-tracking.svg",
    gallery: ["/bid-tracking.svg", "/powerhouse-crm.svg"],
    tags: ["n8n", "Attio", "Softr", "DocsAutomator", "Webhooks"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Financial Tracker",
    description:
      "A personal-finance tracker with spending insights, charts and PDF reports, backed by Supabase with an admin dashboard. Roadmap: an LLM for personalised financial advice and automatic categorisation.",
    image: "/1.png",
    gallery: ["/1.png", "/2.png", "/3.png"],
    tags: ["React", "Vite", "TypeScript", "Supabase", "Recharts"],
    liveUrl: "https://ktr-financial-tracker.vercel.app/",
    githubUrl: "https://github.com/devkane2343/KTR-Financial-Tracker",
  },
  {
    title: "Document Management System",
    client: "TESDA Region VII",
    description:
      "Cloud-based document tracking, numbering, approvals, digital signatures, and full audit logging — streamlining communication across regional offices.",
    image: "/tesdaviidms.png",
    gallery: ["/tesdaviidms.png", "/cms-dashboard-interface.jpg", "/task-management-dashboard.png"],
    tags: ["Next.js", "TypeScript", "Firebase", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Online Application System",
    client: "TESDA Region VII",
    description:
      "Web platform for trainers to apply for NTTC online with real-time tracking, automated certificate generation, and live status notifications.",
    image: "/onaf.png",
    gallery: ["/onaf.png"],
    tags: ["Vanilla JS", "Firebase", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "TESDA Region VII Website",
    client: "TESDA Region VII",
    description:
      "Public-facing institutional site with SEO optimization, dynamic content management, and inquiry handling.",
    image: "/tesdaviiwebsite.png",
    gallery: ["/tesdaviiwebsite.png", "/tesdaviidms.png"],
    tags: ["Next.js", "TypeScript", "React", "Firebase"],
    liveUrl: "https://tesda-region-vii.vercel.app/",
    githubUrl: "#",
  },
  {
    title: "Regional Performance Dashboard",
    client: "TESDA Region VII",
    description:
      "Centralized dashboard for executives to view, analyze, and monitor real-time regional data with role-based access for performance tracking.",
    image: "/tesdaviimis.png",
    gallery: ["/tesdaviimis.png", "/cms-dashboard-interface.jpg"],
    tags: ["Vanilla JS", "JSON", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "n8n × Duda Automation",
    description:
      "Automated content publishing to Duda — image uploads, content sync, and SEO metadata optimization across multiple sites.",
    image: "/n8ntoduda.png",
    gallery: ["/n8ntoduda.png"],
    tags: ["n8n", "Duda", "Automation", "SEO"],
    liveUrl: "#",
    githubUrl: "#",
  },
]

const defaultFeatured = projects.find((p) => p.featured) ?? projects[0]

export function Projects() {
  const [featuredTitle, setFeaturedTitle] = useState<string>(defaultFeatured.title)
  const [selected, setSelected] = useState<Project | null>(null)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [featuredImageIndex, setFeaturedImageIndex] = useState(0)
  const featuredRef = useRef<HTMLDivElement>(null)

  const featured = projects.find((p) => p.title === featuredTitle) ?? defaultFeatured
  const rest = projects.filter((p) => p.title !== featured.title)
  const featuredImages = featured.gallery?.length ? featured.gallery : [featured.image]

  useEffect(() => {
    setGalleryIndex(0)
  }, [selected])

  useEffect(() => {
    setFeaturedImageIndex(0)
  }, [featuredTitle])

  const handleCardClick = (p: Project) => {
    setFeaturedTitle(p.title)
    requestAnimationFrame(() => {
      featuredRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }

  return (
    <section id="projects" className="py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-3">// 03 · projects</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Selected work.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Click any card to feature it. A few are NDA — these are the ones I can show.
          </p>
        </div>

        {/* Featured */}
        <div ref={featuredRef} className="mb-16 scroll-mt-24">
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-stretch">
            <div className="relative rounded-lg overflow-hidden border border-border bg-card group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
              <img
                key={featured.title + featuredImageIndex}
                src={featuredImages[featuredImageIndex] || featured.image}
                alt={featured.title}
                className="w-full h-full object-cover aspect-video lg:aspect-auto animate-fade-in-up"
              />
              {featuredImages.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setFeaturedImageIndex(
                        (i) => (i - 1 + featuredImages.length) % featuredImages.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/70 backdrop-blur border border-border hover:bg-background transition-colors flex items-center justify-center z-20 opacity-0 group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      setFeaturedImageIndex((i) => (i + 1) % featuredImages.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/70 backdrop-blur border border-border hover:bg-background transition-colors flex items-center justify-center z-20 opacity-0 group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <div className="absolute bottom-3 left-3 flex gap-1.5 z-20">
                    {featuredImages.map((src, idx) => (
                      <button
                        key={src}
                        onClick={() => setFeaturedImageIndex(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          featuredImageIndex === idx
                            ? "w-6 bg-primary"
                            : "w-1.5 bg-foreground/30 hover:bg-foreground/50"
                        }`}
                        aria-label={`Image ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-3 right-3 z-20 font-mono text-[10px] tracking-wide px-2 py-0.5 rounded border border-border bg-background/70 backdrop-blur text-muted-foreground">
                    {featuredImageIndex + 1} / {featuredImages.length}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-4 flex-wrap">
                <span className="font-mono text-[10px] tracking-wide px-2 py-0.5 rounded border border-primary/30 bg-primary/5 text-primary">
                  FEATURED
                </span>
                {featured.client && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {featured.client}
                  </span>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-4">
                {featured.title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {featured.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-wide px-2 py-1 rounded border border-border text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setSelected(featured)} className="group">
                  View case study
                  <ArrowUpRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Button>
                {featured.liveUrl !== "#" && (
                  <Button variant="outline" asChild>
                    <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="hairline mb-12" />

        <div className="flex items-center justify-between mb-6">
          <p className="eyebrow">// all projects · click to feature</p>
          <span className="font-mono text-[10px] text-muted-foreground">
            {rest.length} more
          </span>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p) => (
            <button
              key={p.title}
              onClick={() => handleCardClick(p)}
              className="group text-left flex flex-col rounded-lg border border-border bg-card overflow-hidden hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted relative">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-3">
                  <span className="font-mono text-[10px] tracking-wide px-2 py-1 rounded border border-primary/40 bg-background/80 backdrop-blur text-primary">
                    feature this →
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                {p.client && (
                  <p className="font-mono text-[10px] text-muted-foreground mb-1.5 truncate">
                    {p.client}
                  </p>
                )}
                <h3 className="text-base font-semibold text-foreground mb-2 leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] tracking-wide px-1.5 py-0.5 rounded border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                  {p.tags.length > 3 && (
                    <span className="font-mono text-[10px] text-muted-foreground">
                      +{p.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Modal — case study (split layout) */}
        <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
          <DialogContent
            className="!max-w-[min(96vw,1400px)] w-[96vw] p-0 gap-0 overflow-hidden h-[92vh] flex flex-col"
            showCloseButton={false}
          >
            {selected && (() => {
              const galleryImages = selected.gallery?.length
                ? selected.gallery
                : [selected.image]
              const currentImage = galleryImages[galleryIndex] || selected.image
              const d = selected.details
              return (
                <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] flex-1 min-h-0">
                  {/* LEFT — sticky image + meta */}
                  <aside className="relative bg-muted/40 border-b lg:border-b-0 lg:border-r border-border flex flex-col">
                    <div className="relative flex-1 min-h-[260px] lg:min-h-0 overflow-hidden bg-muted flex items-center justify-center">
                      <img
                        key={currentImage}
                        src={currentImage || "/placeholder.svg"}
                        alt={`${selected.title} screenshot ${galleryIndex + 1}`}
                        className="w-full h-full object-contain animate-fade-in-up"
                      />
                      {galleryImages.length > 1 && (
                        <>
                          <button
                            onClick={() =>
                              setGalleryIndex(
                                (i) => (i - 1 + galleryImages.length) % galleryImages.length,
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/80 backdrop-blur border border-border hover:bg-background transition-colors flex items-center justify-center"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() =>
                              setGalleryIndex((i) => (i + 1) % galleryImages.length)
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-background/80 backdrop-blur border border-border hover:bg-background transition-colors flex items-center justify-center"
                            aria-label="Next image"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                          <div className="absolute top-3 right-3 font-mono text-[10px] tracking-wide px-2 py-0.5 rounded border border-border bg-background/80 backdrop-blur text-muted-foreground">
                            {galleryIndex + 1} / {galleryImages.length}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Thumbnails strip */}
                    {galleryImages.length > 1 && (
                      <div className="flex-none border-t border-border bg-background/50 p-2.5 overflow-x-auto scrollbar-hide">
                        <div className="flex gap-2 min-w-max">
                          {galleryImages.map((src, idx) => (
                            <button
                              key={src + idx}
                              onClick={() => setGalleryIndex(idx)}
                              className={`relative h-14 w-20 flex-none rounded overflow-hidden border-2 transition-all ${
                                galleryIndex === idx
                                  ? "border-primary"
                                  : "border-transparent opacity-60 hover:opacity-100"
                              }`}
                              aria-label={`Image ${idx + 1}`}
                            >
                              <img src={src} alt="" className="h-full w-full object-cover" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Meta footer (desktop only — mobile uses header) */}
                    <div className="hidden lg:block flex-none border-t border-border p-5 bg-background/50">
                      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                        {selected.client && (
                          <div className="col-span-2">
                            <p className="font-mono text-[10px] tracking-wide text-muted-foreground mb-0.5">
                              CLIENT
                            </p>
                            <p className="text-sm text-foreground/90 leading-snug">
                              {selected.client}
                            </p>
                          </div>
                        )}
                        {d?.role && (
                          <div className="col-span-2">
                            <p className="font-mono text-[10px] tracking-wide text-muted-foreground mb-0.5">
                              ROLE
                            </p>
                            <p className="text-sm text-foreground/90 leading-snug">{d.role}</p>
                          </div>
                        )}
                        {d?.timeline && (
                          <div className="col-span-2">
                            <p className="font-mono text-[10px] tracking-wide text-muted-foreground mb-0.5">
                              TIMELINE
                            </p>
                            <p className="text-sm text-foreground/90 leading-snug">
                              {d.timeline}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border">
                        {selected.tags.map((t) => (
                          <Badge key={t} variant="outline" className="font-mono text-[10px]">
                            {t}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {selected.liveUrl !== "#" && (
                          <Button asChild size="sm" className="flex-1">
                            <a
                              href={selected.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                              Live
                            </a>
                          </Button>
                        )}
                        {selected.githubUrl !== "#" && (
                          <Button variant="outline" asChild size="sm" className="flex-1">
                            <a
                              href={selected.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="h-3.5 w-3.5 mr-1.5" />
                              Code
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </aside>

                  {/* RIGHT — scrollable case study */}
                  <div className="relative flex flex-col min-h-0">
                    {/* Sticky header bar */}
                    <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-border bg-background/95 backdrop-blur px-6 sm:px-8 py-5">
                      <div className="min-w-0 flex-1">
                        {selected.client && (
                          <p className="font-mono text-[11px] text-muted-foreground mb-1 lg:hidden">
                            {selected.client}
                          </p>
                        )}
                        <DialogTitle className="text-xl sm:text-2xl tracking-tight leading-tight">
                          {selected.title}
                        </DialogTitle>
                        {d && (
                          <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5 font-mono text-[11px] text-muted-foreground lg:hidden">
                            <span>{d.role}</span>
                            {d.timeline && (
                              <>
                                <span>·</span>
                                <span>{d.timeline}</span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => setSelected(null)}
                        className="flex-none h-8 w-8 rounded-md border border-border hover:bg-muted transition-colors flex items-center justify-center"
                        aria-label="Close"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
                      {!d && (
                        <p className="text-base text-muted-foreground leading-relaxed">
                          {selected.description}
                        </p>
                      )}

                      {d && (
                        <>
                          <div className="grid md:grid-cols-2 gap-5">
                            <div className="rounded-md border border-border bg-card/50 p-5">
                              <p className="eyebrow mb-2.5">// overview</p>
                              <p className="text-sm text-foreground/90 leading-relaxed">
                                {d.overview}
                              </p>
                            </div>
                            <div className="rounded-md border border-border bg-card/50 p-5">
                              <p className="eyebrow mb-2.5">// the challenge</p>
                              <p className="text-sm text-foreground/90 leading-relaxed">
                                {d.challenge}
                              </p>
                            </div>
                          </div>

                          <CaseSection label="// approach">
                            <ul className="space-y-2">
                              {d.approach.map((a, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed"
                                >
                                  <span className="font-mono text-xs text-primary/70 mt-1 shrink-0">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span>{a}</span>
                                </li>
                              ))}
                            </ul>
                          </CaseSection>

                          <CaseSection label="// key features">
                            <div className="grid md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden border border-border">
                              {d.features.map((f) => (
                                <div
                                  key={f.title}
                                  className="bg-background p-4 hover:bg-card transition-colors"
                                >
                                  <p className="text-sm font-semibold text-foreground mb-1 leading-snug">
                                    {f.title}
                                  </p>
                                  <p className="text-xs text-muted-foreground leading-relaxed">
                                    {f.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </CaseSection>

                          <CaseSection label="// impact">
                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {d.impact.map((line, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed rounded-md border border-border bg-card/30 p-3"
                                >
                                  <span className="font-mono text-xs text-primary mt-0.5 shrink-0">
                                    ✓
                                  </span>
                                  <span>{line}</span>
                                </div>
                              ))}
                            </div>
                          </CaseSection>

                          <CaseSection label="// tech stack">
                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {d.techStack.map((g) => (
                                <div
                                  key={g.label}
                                  className="rounded-md border border-border bg-card/50 p-3.5"
                                >
                                  <p className="font-mono text-[10px] tracking-wide text-muted-foreground mb-2">
                                    {g.label.toUpperCase()}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5">
                                    {g.items.map((it) => (
                                      <span
                                        key={it}
                                        className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-background text-foreground/90"
                                      >
                                        {it}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CaseSection>
                        </>
                      )}

                      {/* Mobile-only meta + actions */}
                      <div className="lg:hidden pt-4 border-t border-border space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                          {selected.tags.map((t) => (
                            <Badge key={t} variant="outline" className="font-mono text-[10px]">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {selected.liveUrl !== "#" && (
                            <Button asChild size="sm">
                              <a
                                href={selected.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                                Live
                              </a>
                            </Button>
                          )}
                          {selected.githubUrl !== "#" && (
                            <Button variant="outline" asChild size="sm">
                              <a
                                href={selected.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Github className="h-3.5 w-3.5 mr-1.5" />
                                Code
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })()}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

function CaseSection({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="eyebrow mb-3">{label}</p>
      {children}
    </div>
  )
}
