const groups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL (PL/pgSQL, T-SQL)", "PHP", "Rust (Tauri)", "HTML", "CSS"],
  },
  {
    label: "Front-End",
    items: ["React 19", "Next.js 16 (App Router)", "Tailwind CSS 4", "shadcn/ui", "Framer Motion", "GSAP", "Recharts", "React Flow", "dnd-kit", "Vite", "Tauri v2 (desktop)"],
  },
  {
    label: "Back-End & APIs",
    items: ["Node.js", "Route Handlers & Middleware", "REST APIs", "Webhooks", "NextAuth (Auth.js)", "MCP servers", "Zod", "Laravel"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Supabase (RLS, triggers, Realtime, Storage)", "SQL Server / Azure SQL", "Neon", "Firebase", "Pinecone", "PGlite", "SQLite"],
  },
  {
    label: "AI & LLMs",
    items: ["Claude API (Opus, Sonnet, Haiku)", "Azure OpenAI", "OpenAI SDK", "Tool / function calling", "RAG & grounded chat", "Prompt engineering", "AI guardrails", "Claude Code", "Cursor"],
  },
  {
    label: "Automation & Integrations",
    items: ["n8n", "Zapier", "HubSpot API", "monday.com API", "Geotab API", "Hubstaff API", "Microsoft Graph", "Google Workspace APIs", "Meta / TikTok / LinkedIn APIs", "QuickBooks", "Playwright", "Web scraping", "Softr", "Attio", "DocsAutomator", "Bitrix24", "Duda", "WordPress"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Vercel (Cron, Runtime Cache)", "Microsoft Azure", "Google Cloud Platform", "GitHub Actions CI/CD", "Azure DevOps", "Docker", "Cloudflare", "Sentry", "Git"],
  },
  {
    label: "Security & Identity",
    items: ["OAuth 2.0", "OpenID Connect (PKCE)", "SSO (Google, Entra ID)", "JWT / JWKS", "RBAC", "Row-Level Security", "argon2id", "Audit logging", "OWASP reviews", "Secret scanning", "HIPAA-aware design"],
  },
  {
    label: "Data & ETL",
    items: ["ETL pipelines", "pandas", "Data cleaning & dedupe", "Financial reconciliation", "SheetJS / ExcelJS / openpyxl", "pdf-lib", "jsPDF"],
  },
  {
    label: "Testing & Quality",
    items: ["Vitest", "Playwright (E2E)", "Testing Library", "Node.js test runner", "PGlite", "CI quality gates", "Code review"],
  },
  {
    label: "Email & Deliverability",
    items: ["Gmail / Google Workspace", "Microsoft Graph mail", "Resend", "SPF / DKIM / DMARC", "DNS", "Mailbox warm-up", "RFC 8058 unsubscribe", "Spam Act compliance"],
  },
  {
    label: "Web, SEO & Analytics",
    items: ["Static site generation", "Technical SEO", "JSON-LD", "XML sitemaps", "llms.txt", "Search Console", "Tag Manager", "UTM attribution", "Lead scoring"],
  },
] as const

export function Skills() {
  return (
    <section id="skills" className="py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-3">// 05 · skills</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4">
            Tools of the trade.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            The stack I ship with in production, grouped by what it actually does.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden border border-border">
          {groups.map((g) => (
            <div key={g.label} className="bg-background p-6 hover:bg-card transition-colors">
              <div className="flex items-baseline justify-between mb-4">
                <p className="eyebrow">// {g.label.toLowerCase()}</p>
                <span className="font-mono text-[10px] text-muted-foreground">{g.items.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[11px] px-2 py-0.5 rounded border border-border text-foreground/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
