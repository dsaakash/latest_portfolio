import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://aakashsavant.com"),
  title: {
    default: "Aakash Savant | AI Solutions Architect & Product Engineering Consultant",
    template: "%s | Aakash Savant",
  },
  description:
    "I help startups, SaaS companies, and growing businesses design, build, and scale intelligent digital products through AI engineering, full-stack development, and cloud architecture.",
  keywords: [
    "Aakash Savant",
    "AI Solutions Architect",
    "Senior Python Engineer",
    "Full-Stack Developer",
    "SaaS & Product Consultant",
    "FastAPI",
    "Django",
    "Next.js",
    "LangGraph",
    "RAG Systems",
    "Cloud Architecture",
  ],
  authors: [{ name: "Aakash Savant", url: "https://aakashsavant.com" }],
  openGraph: {
    title: "Aakash Savant | AI Solutions Architect & Product Engineering Studio",
    description:
      "Turning complex ideas into scalable AI-powered products. Explore the interactive digital engineering studio.",
    url: "https://aakashsavant.com",
    siteName: "Aakash Savant",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aakash Savant | AI Solutions Architect & Product Engineering Consultant",
    description: "I help businesses turn ideas into scalable AI-powered products.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0F172A] text-[#E2E8F0] antialiased selection:bg-[#2563EB]/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
