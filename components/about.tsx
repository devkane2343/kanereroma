const stats = [
  { value: "1,200+", label: "employees on the payroll platform I built" },
  { value: "100K+", label: "fleet devices billed per monthly run" },
  { value: "8,000+", label: "leads sourced in two weeks" },
  { value: "3+", label: "yrs shipping production systems" },
] as const

export function About() {
  return (
    <section id="about" className="py-28 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="eyebrow mb-3">// 01 · about</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground max-w-3xl">
            I learn how a client&apos;s business actually runs before I write a line of code.
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 items-start mb-16">
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden border border-border bg-card max-w-xs">
              <img
                src="/ProfP.png"
                alt="Jan Kane T. Reroma"
                className="w-full h-full object-cover"
                width={300}
                height={400}
              />
            </div>
            <div className="mt-4 space-y-1 max-w-xs">
              <p className="font-mono text-xs text-muted-foreground">based in</p>
              <p className="text-sm text-foreground">Minglanilla, Cebu · Philippines</p>
            </div>
          </div>

          <div className="space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <p className="animate-about-para">
              I&apos;m a <span className="text-foreground">Full Stack Developer and AI Engineer</span> with 3+ years of
              experience building and running production web platforms, AI assistants and workflow automation for
              companies in the USA, Australia and the Philippines. I specialise in Next.js, React, TypeScript, Node.js,
              Python, PostgreSQL (Supabase), SQL Server and n8n.
            </p>
            <p className="animate-about-para-delayed">
              I integrate <span className="text-foreground">large language models</span> (Claude / Anthropic, Azure
              OpenAI) and <span className="text-foreground">business APIs</span> (HubSpot, monday.com, Geotab, Google
              Workspace, Microsoft Graph) into secure, well-tested systems, with single sign-on, row-level security,
              audit trails and CI on every change.
            </p>
            <p className="animate-about-para-delayed">
              What sets me apart: I learn the operations, constraints and goals first, then deliver end-to-end
              solutions that improve efficiency, reduce costs and drive measurable impact.
            </p>
            <p className="animate-about-para-delayed">
              Right now I&apos;m AI Engineer at Locale Homes Australia (Perth), AI Solutions &amp; Innovation Architect at
              APMG Services (Victoria) and Full-Stack Developer at Simple.biz (New York).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-background p-6 sm:p-8 hover:bg-card transition-colors"
            >
              <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-1">{s.value}</p>
              <p className="font-mono text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
