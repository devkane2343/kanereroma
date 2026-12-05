import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Jan Kane Reroma — Full-Stack Developer & AI Engineer",
  description:
    "Full Stack Developer and AI Engineer building production web platforms, AI assistants and workflow automation with Next.js, React, TypeScript, Python, Supabase and n8n — integrating Claude, Azure OpenAI and business APIs like HubSpot, monday.com and Microsoft Graph into secure, well-tested systems.",
  keywords: [
    "Full-Stack Developer",
    "AI Engineer",
    "Automation & Integrations Specialist",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Supabase",
    "PostgreSQL",
    "n8n",
    "Claude API",
    "Azure OpenAI",
    "Model Context Protocol",
    "HubSpot",
    "monday.com",
    "API Integration",
    "Jan Kane Reroma",
    "Kane Reroma",
  ],
  authors: [{ name: "Jan Kane T. Reroma" }],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Jan Kane Reroma — Full-Stack Developer & AI Engineer",
    description:
      "Production web platforms, AI assistants and workflow automation for teams in the USA, Australia and the Philippines.",
    url: "https://kanereroma.vercel.app",
    siteName: "Jan Kane Reroma",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jan Kane Reroma — Full-Stack Developer & AI Engineer",
    description:
      "Production web platforms, AI assistants and workflow automation.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
