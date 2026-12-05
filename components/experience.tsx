import { Award, GraduationCap, MapPin, Calendar } from "lucide-react"

type Experience = {
  role: string
  company: string
  location: string
  period: string
  status?: "current" | "completed"
  summary: string
  bullets?: string[]
  tags: string[]
  icon?: string
  iconClassName?: string
}

const experiences: Experience[] = [
  {
    role: "AI Engineer",
    company: "Locale Homes Australia (Locale Group)",
    location: "Perth, WA, Australia · Remote",
    period: "September 2026 — Present",
    status: "current",
    summary:
      "Lead developer (~61% of commits, two-developer team) of Locale Launchpad, the internal operations platform for an Australian new-homes sales, finance and wealth group, unifying HubSpot, monday.com, SharePoint and builder data in one Next.js 16 app for sales, marketing, HR, accounting and operations.",
    bullets: [
      "CRM & data sync — read-only mirrors of HubSpot and monday.com (17 boards, 19,000+ items) in Supabase PostgreSQL, kept current by 13 Vercel Cron jobs with watermarks, refetch queues, lease-based locks and API call budgets.",
      "Jarvis AI assistant — Azure OpenAI with tool calling and knowledge-base search over SharePoint (Microsoft Graph, Sites.Selected) and PostgreSQL full-text search; per-tool field allow-lists keep commission, pricing and contact data away from the model.",
      "HomeScope quote builder — quotes driven by builder catalogues (9 builders, 108 boards) with agreement PDFs from a custom, dependency-free PDF engine, plus a serverless Playwright / headless Chromium poller that reads builders' own portals.",
      "Sales, marketing & HR modules — sales pipeline, deal submissions, consultant portal, Meta / TikTok / LinkedIn ad attribution, a live org chart over Supabase Realtime, n8n workflows and an MCP server for integrations.",
      "Identity & security — Microsoft Entra ID SSO (OpenID Connect with issuer, audience, nonce and tenant checks) with per-person access grants, and Row-Level Security on every table with default grants revoked.",
      "Delivery & quality — 80 migrations, 160+ tables and 64 API routes in about six weeks; GitHub Actions CI runs type-checks, 3,100+ automated tests (PGlite), secret scanning and a docs gate, with CODEOWNERS review on every PR.",
    ],
    tags: ["Next.js 16", "Supabase", "Azure OpenAI", "Entra ID", "Microsoft Graph", "HubSpot", "monday.com", "n8n", "MCP", "Playwright"],
    icon: "/locale-logo.svg",
    iconClassName: "bg-[#323232] p-1.5",
  },
  {
    role: "AI Solutions & Innovation Architect",
    company: "APMG Services",
    location: "Victoria, Australia · Remote",
    period: "June 2026 — Present",
    status: "current",
    summary:
      "Architected and built an AI-driven lead generation and outreach platform for an Australian commercial painting and property maintenance company (Commercial Painters AU): one Next.js codebase running a role-gated operations console and a public customer portal, with n8n automating the funnel from lead sourcing and AI-written outreach to sales hand-off.",
    bullets: [
      "Lead ETL pipeline — Google Maps, Bing Maps and LinkedIn exports into clean Supabase records with column mapping, place-ID de-duplication and email validation; 8,000+ targeted leads across 93 business categories in two weeks.",
      "AI-personalised outreach — Claude-written cold email grounded in per-sector knowledge bases and 8 per-service templates, delivered through Gmail via authenticated n8n webhooks; 3,400+ sends logged to a per-email ledger.",
      "Deliverability & compliance — SPF, DKIM and DMARC all passing, a staged mailbox warm-up, and Spam Act–compliant RFC 8058 one-click unsubscribe with organisation-level suppression.",
      "Existing-customer guard — folded 265 customer spellings into 228 real clients and matched leads on address, mail domain, website and name, blocking 529 of 8,077 leads (6.5%) before send.",
      "Telemetry, scoring & hand-off — filtered mail-gateway link scanners from genuine visits, scored leads on portal intent, and sent human-approved Claude follow-ups with one-click hand-off to sales.",
      "Customer portal & AI assistant — consent-gated enquiries and a Claude Haiku assistant answering only from the company knowledge base, behind rate limits, a per-visitor quota and a daily spend kill switch.",
      "Identity & access (Google Cloud) — Google Workspace SSO (OAuth 2.0 / OIDC with PKCE, JWKS-verified ID tokens), a service account with domain-wide delegation to the Admin SDK, RBAC, view-as impersonation and an audit trail.",
      "Website & SEO — commercialpaintersau.com.au, a static Next.js site of ~1,440 pages with JSON-LD, XML sitemap, llms.txt, GTM and Search Console. Both codebases covered by 1,350+ Vitest tests and Playwright E2E tests.",
    ],
    tags: ["Next.js 16", "Claude API", "n8n", "Supabase", "Google Cloud", "Gmail", "jose", "Vitest", "Playwright", "SEO"],
    icon: "/apmg-logo.webp",
    iconClassName: "bg-white p-1.5",
  },
  {
    role: "Full Stack Developer (AI/API Automation Specialist)",
    company: "Simple.biz",
    location: "New York, USA · Remote",
    period: "November 2025 — Present",
    status: "current",
    summary:
      "Lead developer of Simple.biz's internal platforms and client systems: Simple HQ, the company's HR, payroll and operations platform; the Gridline billing system for client Gridline Software; and a HIPAA-compliant workflow migration.",
    bullets: [
      "Simple HQ — designed and built end to end as sole developer (2,880+ commits): HR, payroll and operations for 1,200+ active employees on Next.js 16, React 19 and Supabase (~160 tables, 110+ triggers, RLS, Realtime) with 460+ API route handlers.",
      "Payroll & payments — a seven-step Payroll Wizard with unusual-pay scoring and a bank-mismatch guardrail with AI summaries; payment dispatch across six payout processors including Wise and bank wires; PDF paystubs by email.",
      "AI, APIs & automation — “Penny”, a Claude assistant on five surfaces with per-user daily quotas; an external REST API with per-key field grants and an MCP server; 29 n8n email workflows; Hubstaff, Google Workspace and monday.com integrations.",
      "Security & reliability — Google Workspace SSO (NextAuth, JWT), RBAC across 10 roles, impersonation and audit logging, OWASP-based security audits, 29 Vercel Cron jobs, 11,000+ automated test cases and a public status page.",
      "HQ Tracker (in development) — an in-house desktop time tracker to replace Hubstaff: Tauri v2 with a Rust core, a React window and a SQLite slot store, built to write tracked time straight into Simple HQ payroll.",
      "Gridline Billing System — Python ETL and billing engine for a Geotab fleet-telematics reseller: 100,000+ devices across ~200 customer databases per monthly run, QuickBooks imports and a $0.00 reconciliation gate.",
      "Billing portal — Next.js 16 on Azure App Service with Entra ID SSO, customer self-service (argon2id, lockout, session revocation), 59 API routes over Azure SQL and an append-only audit log; migrated a legacy FastAPI layer.",
      "HIPAA-compliant migration — leading the move from Zapier to self-hosted n8n, with an automation that scores every workflow on complexity, compliance risk and migration priority before it is rebuilt.",
    ],
    tags: ["Next.js 16", "Supabase", "Python", "Azure SQL", "Entra ID", "Claude API", "MCP", "n8n", "HIPAA", "Tauri / Rust", "GitHub Actions"],
    icon: "/simple-logo.png",
    iconClassName: "bg-white p-1",
  },
  {
    role: "Automation Workflow Specialist",
    company: "Powerhouse Ventures Ltd.",
    location: "Sydney, Australia · Remote",
    period: "April 2026 — June 2026",
    status: "completed",
    summary:
      "Developed and managed AI-driven investor operations for a Sydney investment firm, integrating APIs and webhooks to streamline business processes and reduce manual administration.",
    bullets: [
      "Automated fund management, bidding workflows and investor onboarding across Softr, Attio and n8n.",
      "Generated investor documents with DocsAutomator, with automated receipt confirmations and email communications.",
    ],
    tags: ["n8n", "Attio", "Softr", "DocsAutomator", "Webhooks"],
    icon: "/powerhouse-logo.png",
    iconClassName: "bg-[#0a2f5e] p-1",
  },
  {
    role: "I.T. Systems Developer",
    company: "TESDA Regional Operations Division",
    location: "Cebu, Philippines",
    period: "October 2023 — November 2025",
    status: "completed",
    summary:
      "Led full-stack development of large-scale internal systems using Next.js, React, Node.js and Supabase — eliminating reliance on external contractors and delivering significant cost and time savings.",
    bullets: [
      "Performance Analytics Dashboard — real-time metrics and role-based access for organizational performance tracking.",
      "Document Management System — cloud-based approvals, digital signatures, and full audit logging.",
      "Online Application & Tracking System — workflow automation with live status notifications for applicants and staff.",
      "Official Organization Website — public-facing site with SEO optimization and dynamic content management.",
    ],
    tags: ["Next.js", "React", "Node.js", "Supabase", "Firebase"],
    icon: "/tesda.png",
  },
  {
    role: "Internship — IT Support Staff",
    company: "TESDA Regional Operations Division",
    location: "Cebu, Philippines",
    period: "March 2023 — September 2023",
    status: "completed",
    summary:
      "Created an Inventory System for the Provincial Training Center to keep every tool and piece of equipment in check for maintenance and inventory counts, alongside hardware and software support.",
    tags: ["Inventory System", "Hardware & Software Support"],
    icon: "/tesda.png",
  },
]

const certifications = [
  "National TVET Trainer's Certificate",
  "JavaScript Essentials 1",
  "Computer Systems Servicing NC II",
  "Trainer's Methodology I",
]

export function Experience() {
  return (
    <section id="experience" className="py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-14">
          <p className="eyebrow mb-3">// 04 · experience</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Career timeline.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            3+ years across government systems, HR and payroll, fleet-telematics billing, property
            maintenance and new-homes operations — shipping production systems end to end for teams in
            the USA, Australia and the Philippines.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 sm:left-3 top-2 bottom-2 w-px bg-border" />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-8 sm:pl-12">
                <div className="absolute left-0 sm:left-3 top-2 -translate-x-1/2 h-2 w-2 rounded-full bg-primary ring-4 ring-background" />

                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    {exp.period}
                  </span>
                  {exp.status === "current" && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-primary px-1.5 py-0.5 rounded border border-primary/30 bg-primary/5">
                      <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
                      current
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-4 mb-2">
                  {exp.icon && (
                    <div
                      className={`hidden sm:flex shrink-0 h-12 w-12 rounded-md border border-border items-center justify-center overflow-hidden ${
                        exp.iconClassName ?? "bg-white"
                      }`}
                    >
                      <img
                        src={exp.icon}
                        alt={exp.company}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight leading-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-foreground/80 mt-1 inline-flex items-center gap-1.5 flex-wrap">
                      <span className="font-medium">{exp.company}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                  {exp.summary}
                </p>

                {exp.bullets && exp.bullets.length > 0 && (
                <ul className="space-y-2 mb-5">
                  {exp.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80 leading-relaxed">
                      <span className="font-mono text-xs text-primary/70 mt-1 shrink-0">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] tracking-wide px-2 py-1 rounded border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Education */}
            <div className="relative pl-8 sm:pl-12">
              <div className="absolute left-0 sm:left-3 top-2 -translate-x-1/2 h-2 w-2 rounded-full bg-muted-foreground/40 ring-4 ring-background" />
              <div className="flex items-start gap-3">
                <GraduationCap className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Bachelor of Science in Information Technology</h3>
                  <p className="text-sm text-muted-foreground mt-1">St. Cecilia&apos;s College — Cebu, Philippines</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-6">
            <Award className="h-5 w-5 text-muted-foreground" />
            <p className="eyebrow !text-foreground">// certifications</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border">
            {certifications.map((c) => (
              <div key={c} className="bg-background p-5 hover:bg-card transition-colors">
                <p className="text-sm text-foreground/90 leading-snug">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
