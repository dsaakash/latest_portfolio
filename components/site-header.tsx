"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Calendar, Menu, X } from "lucide-react"
import { CAL_BOOKING_URL, PROFILE } from "@/lib/portfolio-data"

interface SiteHeaderProps {
  onBookClick?: () => void
  studioMode?: "studio" | "traditional"
  onToggleMode?: (mode: "studio" | "traditional") => void
}

const NAV_LINKS = [
  { href: "/", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/work-with-me", label: "Work With Me" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
]

export default function SiteHeader({ onBookClick, studioMode, onToggleMode }: SiteHeaderProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#334155]/80 bg-[#0F172A]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#334155] bg-[#1E293B] text-xs font-bold text-[#06B6D4]">
            AS
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#E2E8F0] sm:text-base">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] text-[#94A3B8] sm:block">
              AI Solutions Architect · Product Studio
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-[#06B6D4]" : "text-[#94A3B8] hover:text-[#E2E8F0]"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {onToggleMode && studioMode && (
            <div className="hidden items-center rounded-lg border border-[#334155] bg-[#0B1120] p-0.5 sm:inline-flex">
              <button
                type="button"
                onClick={() => onToggleMode("studio")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  studioMode === "studio"
                    ? "bg-[#2563EB] text-white"
                    : "text-[#94A3B8] hover:text-[#E2E8F0]"
                }`}
              >
                Interactive Studio
              </button>
              <button
                type="button"
                onClick={() => onToggleMode("traditional")}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  studioMode === "traditional"
                    ? "bg-[#2563EB] text-white"
                    : "text-[#94A3B8] hover:text-[#E2E8F0]"
                }`}
              >
                Traditional View
              </button>
            </div>
          )}

          {onBookClick ? (
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8] sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Book a Discovery Call</span>
            </button>
          ) : (
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8] sm:text-sm"
            >
              <Calendar className="h-4 w-4" />
              <span>Book a Discovery Call</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-[#334155] p-2 text-[#94A3B8] hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#334155] bg-[#0F172A] px-4 py-4 lg:hidden">
          {onToggleMode && studioMode && (
            <div className="mb-4 flex rounded-lg border border-[#334155] bg-[#0B1120] p-1">
              <button
                type="button"
                onClick={() => {
                  onToggleMode("studio")
                  setMobileOpen(false)
                }}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium ${
                  studioMode === "studio" ? "bg-[#2563EB] text-white" : "text-[#94A3B8]"
                }`}
              >
                Interactive Studio
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleMode("traditional")
                  setMobileOpen(false)
                }}
                className={`flex-1 rounded-md py-1.5 text-xs font-medium ${
                  studioMode === "traditional" ? "bg-[#2563EB] text-white" : "text-[#94A3B8]"
                }`}
              >
                Traditional View
              </button>
            </div>
          )}
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#E2E8F0] hover:bg-[#1E293B]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
