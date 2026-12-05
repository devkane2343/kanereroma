import { Code2, Bot, Workflow, Database, ShieldCheck, Megaphone } from "lucide-react"

const services = [
  {
    num: "01",
    icon: Code2,
    title: "Full-Stack Platforms",
    description:
      "Production web platforms on Next.js, React, TypeScript and Supabase — from the data model and row-level security to API routes, CI and deployment, built to run a whole business.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase"],
  },
  {
    num: "02",
    icon: Bot,
    title: "AI Engineering",
    description:
      "LLM assistants with tool calling and knowledge-base grounding on Claude and Azure OpenAI, plus MCP servers — with guardrails built in: field allow-lists, rate limits, per-user quotas and spend kill switches.",
    tags: ["Claude API", "Azure OpenAI", "MCP", "RAG"],
  },
  {
    num: "03",
    icon: Workflow,
    title: "Workflow Automation & Integrations",
    description:
      "n8n workflows, Zapier-to-n8n migrations (including HIPAA-compliant ones) and integrations with HubSpot, monday.com, Google Workspace, Microsoft Graph and Hubstaff.",
    tags: ["n8n", "Zapier", "HubSpot", "Microsoft Graph"],
  },
  {
    num: "04",
    icon: Database,
    title: "Data Pipelines & Billing",
    description:
      "ETL pipelines, CRM mirrors and billing engines in Python and SQL — rate-limited API clients, incremental sync and reconciliation gates that make the numbers trustworthy.",
    tags: ["Python", "PostgreSQL", "Azure SQL", "ETL"],
  },
  {
    num: "05",
    icon: ShieldCheck,
    title: "Identity, Security & Compliance",
    description:
      "Single sign-on with Google Workspace and Microsoft Entra ID (OAuth 2.0 / OIDC), role-based access, row-level security, audit logging, OWASP reviews and HIPAA-aware workflow design.",
    tags: ["OIDC / SSO", "RBAC", "RLS", "HIPAA"],
  },
  {
    num: "06",
    icon: Megaphone,
    title: "Lead Generation, Outreach & SEO",
    description:
      "AI-personalised outreach with deliverability done properly (SPF, DKIM, DMARC, one-click unsubscribe), bot-resistant tracking and lead scoring, plus static sites with technical SEO.",
    tags: ["Gmail", "SPF / DKIM / DMARC", "JSON-LD", "Lead scoring"],
  },
] as const

export function Services() {
  return (
    <section id="services" className="py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <p className="eyebrow mb-3">// 02 · services</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground mb-4">
            What I build.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Six overlapping disciplines I combine on every engagement — from internal platforms to
            client-facing production systems.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden border border-border">
          {services.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.num}
                className="group relative bg-background p-8 lg:p-10 hover:bg-card transition-colors"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="rounded-md border border-border bg-card p-2.5 group-hover:border-primary/40 transition-colors">
                    <Icon className="h-5 w-5 text-foreground" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{s.num}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {s.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] tracking-wide px-2 py-1 rounded border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
