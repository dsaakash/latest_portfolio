import type React from "react"
import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "Aakash Savant | AI Architect & Technical Partner for Founders",
  description: "I help startup founders and SaaS teams build scalable AI products, automation workflows, and high-performance Python backends from idea to production.",
  keywords: "AI Architect, Technical Partner, SaaS Consultant, Python Engineer, FastAPI, Django, React, AI Product Development",
  authors: [{ name: "Aakash Savant" }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
